"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { BOOKING_URL, EXCLUSIVE_HIRE, GIFT_VOUCHER_URL, ROOMS } from "@/lib/config";

const LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/functions", label: "Events & Weddings" },
  { href: "/whats-on", label: "What's On" },
  { href: "/about", label: "Our Story" },
];

// Each space has its own page, linked by name from every page (Lucas, 16 Dec 2026).
const SPACES = [...ROOMS, EXCLUSIVE_HIRE].map((space) => ({
  href: `/functions/${space.slug}`,
  label: space.name,
}));

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="nav-brand" onClick={() => setOpen(false)}>
          <img src="/logos/elvina-mermaid-sundial.svg" alt="Elvina" className="nav-logo" />
        </Link>

        <nav className="nav-links">
          <a href="/menu">Menu</a>
          <span className="nav-sep">/</span>
          <div className="nav-item">
            <a href="/functions">Events &amp; Weddings</a>
            <ul className="nav-sub" aria-label="Our spaces">
              {SPACES.map((space) => (
                <li key={space.href}>
                  <a href={space.href}>{space.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <span className="nav-sep">/</span>
          <a href="/whats-on">What&apos;s On</a>
          <span className="nav-sep">/</span>
          <a href="/about">Our Story</a>
          <span className="nav-sep">/</span>
          <a
            href={GIFT_VOUCHER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-gift"
          >
            Gift Vouchers
          </a>
        </nav>

        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-tan nav-cta"
        >
          Book
        </a>

        <button
          type="button"
          className={`nav-toggle${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`nav-mobile${open ? " is-open" : ""}`}>
        {LINKS.map((l) => (
          <Fragment key={l.href}>
            <a href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
            {l.href === "/functions" && (
              <div className="nav-mobile-sub">
                {SPACES.map((space) => (
                  <a key={space.href} href={space.href} onClick={() => setOpen(false)}>
                    {space.label}
                  </a>
                ))}
              </div>
            )}
          </Fragment>
        ))}
        <a
          href={GIFT_VOUCHER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-mobile-gift"
          onClick={() => setOpen(false)}
        >
          Gift Vouchers
        </a>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-tan nav-mobile-cta"
          onClick={() => setOpen(false)}
        >
          Book a Table
        </a>
      </div>
    </header>
  );
}
