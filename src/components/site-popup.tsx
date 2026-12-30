"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOOKING_URL, POPUP } from "@/lib/config";
import { trackPopup } from "@/lib/tracking";

// Site-wide visual pop-up: opens shortly after arrival, closes via the Close button, Escape, backdrop tap
// or sticky mobile close bar, and stays hidden for POPUP.hideForDays once closed. Hidden on /thanks and
// /functions pages so event enquirers aren't interrupted.
const STORAGE_KEY = `elvina_popup:${POPUP.id}`;

function isHiddenPath(pathname: string) {
  return pathname === "/thanks" || pathname === "/functions" || pathname.startsWith("/functions/");
}

export function SitePopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (!POPUP.enabled || isHiddenPath(pathname)) return;
    try {
      const closedAt = Number(localStorage.getItem(STORAGE_KEY) || 0);
      if (closedAt && Date.now() - closedAt < POPUP.hideForDays * 86400000) return;
    } catch {}
    const timer = window.setTimeout(() => {
      lastFocus.current = document.activeElement;
      setOpen(true);
      trackPopup("popup_view", POPUP.id);
    }, POPUP.delayMs);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss("popup_close");
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  });

  function dismiss(action: "popup_close" | "popup_book" | "popup_whats_on") {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}
    trackPopup(action, POPUP.id);
    setOpen(false);
    (lastFocus.current as HTMLElement | null)?.focus?.();
  }

  if (!open) return null;

  const now = Date.now();
  const activeFeature = POPUP.features.find((f) => now < new Date(f.until).getTime());
  const featurePoster = activeFeature && (
    <Image
      src={activeFeature.image}
      alt={activeFeature.imageAlt}
      width={1080}
      height={1350}
      sizes="(max-width: 720px) 136px, 380px"
      priority
    />
  );
  const showNote = Boolean(POPUP.note && (!POPUP.noteUntil || now < new Date(POPUP.noteUntil).getTime()));

  return (
    <div className="site-popup" onClick={(e) => e.target === e.currentTarget && dismiss("popup_close")}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`site-popup-dialog${activeFeature ? " has-feature" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-popup-title"
      >
        <button
          type="button"
          className="site-popup-close"
          aria-label="Close"
          onClick={() => dismiss("popup_close")}
        >
          <span aria-hidden="true">&times;</span>
        </button>

        <div className={`site-popup-panel${activeFeature ? " has-feature" : ""}`}>
          {activeFeature && (
            <div className="site-popup-hero">
              {activeFeature.href ? (
                <a
                  href={activeFeature.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-popup-hero-poster"
                  onClick={() => dismiss("popup_book")}
                  aria-label={`${activeFeature.title} - ${activeFeature.cta}`}
                >
                  {featurePoster}
                </a>
              ) : (
                <div className="site-popup-hero-poster">{featurePoster}</div>
              )}
              <div className="site-popup-hero-copy">
                <span className="site-popup-feature-label">{activeFeature.label}</span>
                <h3>{activeFeature.title}</h3>
                <p>{activeFeature.text}</p>
                {activeFeature.href && activeFeature.cta && (
                  <a
                    href={activeFeature.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-tan site-popup-hero-cta"
                    onClick={() => dismiss("popup_book")}
                  >
                    {activeFeature.cta}
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="site-popup-main">
            <div className="site-popup-head">
              {POPUP.eyebrow && <span className="site-popup-eyebrow">{POPUP.eyebrow}</span>}
              <h2 id="site-popup-title">{POPUP.title}</h2>
            </div>

            <div className="site-popup-cards">
              {POPUP.cards.map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-popup-card"
                  onClick={() => dismiss("popup_book")}
                >
                  <div
                    className={`site-popup-card-media${card.fit === "contain" ? " is-contain" : ""}`}
                    style={card.bg ? { background: card.bg } : undefined}
                  >
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      width={600}
                      height={840}
                      sizes="(max-width: 720px) 32vw, 180px"
                    />
                  </div>
                  <div className="site-popup-card-body">
                    <strong>{card.title}</strong>
                    <em>{card.whenOneOff && now < new Date(card.whenOneOff.until).getTime() ? card.whenOneOff.text : card.when}</em>
                    <span>{card.detail}</span>
                  </div>
                </a>
              ))}
            </div>

            {showNote && <p className="site-popup-note">{POPUP.note}</p>}

            <div className="site-popup-actions">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn site-popup-book"
                onClick={() => dismiss("popup_book")}
              >
                Book a Table
              </a>
              <Link href="/whats-on" className="btn site-popup-secondary" onClick={() => dismiss("popup_whats_on")}>
                What&apos;s On
              </Link>
            </div>

            <button type="button" className="site-popup-dismiss" onClick={() => dismiss("popup_close")}>
              No thanks, close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
