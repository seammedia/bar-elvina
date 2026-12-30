import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { IconMail, IconPhone, Arrow } from "@/components/icons";
import { ROOMS, BUSINESS, EXCLUSIVE_HIRE, FUNCTION_PACK_URL } from "@/lib/config";
import { sharePreview } from "@/lib/share";

const title = "Avalon Wedding Venue & Private Dining | Elvina";
const description =
  "Plan weddings, private dining, corporate events and group lunches at Elvina in Avalon Beach on Sydney's Northern Beaches. Explore five distinct spaces and enquire online.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/functions" },
  ...sharePreview({
    title,
    description,
    path: "/functions",
    image: "garden-terrace.jpg",
    alt: "Long table set for an event on the Garden Terrace at Elvina, Avalon Beach",
  }),
};

const occasions = [
  { title: "Weddings", body: "Ceremonies, receptions and rehearsal dinners with the coastal Mediterranean as your backdrop." },
  { title: "Private Celebrations", body: "Birthdays, engagements, anniversaries: the milestones worth gathering for." },
  { title: "Corporate & Groups", body: "Team lunches, client dinners, end-of-year parties and everything between." },
];

export default function FunctionsPage() {
  return (
    <>
      <Nav />
      <section className="event-hero">
        <div className="event-copy">
          <span className="eyebrow">Avalon Beach</span>
          <h1>Weddings &amp;<br />private events</h1>
          <p>Gather in a private dining room or on the terrace. For larger events, hire the whole venue for up to {EXCLUSIVE_HIRE.seated} seated guests or {EXCLUSIVE_HIRE.standing} standing.</p>
          <a className="btn btn-dark" href="#enquire" data-enquiry="hero">Enquire about your event <Arrow /></a>
          <a href={FUNCTION_PACK_URL} download="Elvina-Function-Pack.pdf" className="pack-link">Download the function pack (PDF)</a>
        </div>
        <div className="event-photo">
          <Image src="/images/venue-terrace.jpg" alt="The dining terrace at Elvina in Avalon Beach" fill sizes="(max-width: 800px) 100vw, 50vw" preload />
        </div>
      </section>

      <section className="section-pad-sm">
        <div className="container">
          <div className="functions-intro">
            <div className="rooms-head" style={{ maxWidth: 560, marginBottom: 0 }}>
              <span className="eyebrow">What We Host</span>
              <h2 style={{
                fontFamily: "var(--display)", fontWeight: 500,
                fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "0.02em",
                textTransform: "uppercase", color: "var(--burnt-sienna)",
                margin: "0 0 18px", lineHeight: 1.1,
              }}>
                Made for the occasion.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--burnt-sienna)", margin: "0 0 24px" }}>
                Tell us how many people you’re bringing and what you’d like to celebrate.
                We’ll help you choose a space, a menu and drinks for the occasion.
              </p>
              <Link href="/functions/exclusive-hire" className="pack-link">Explore exclusive venue hire <Arrow /></Link>
            </div>
            <div className="occasions">
              {occasions.map((o) => (
                <div key={o.title} className="occasion">
                  <h4>{o.title}</h4>
                  <p>{o.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad-sm" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="rooms-head" style={{ maxWidth: 640 }}>
            <span className="eyebrow">The Spaces</span>
            <h2 style={{
              fontFamily: "var(--display)",
              fontWeight: 500,
              fontSize: "clamp(28px, 4vw, 44px)",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: "var(--burnt-sienna)",
              margin: "0 0 18px",
              lineHeight: 1.1,
            }}>
              Five rooms, one view.
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--burnt-sienna)", margin: 0 }}>
              Each space has its own feel and capacity. Mix and match, or take the
              whole venue. We&apos;ll tailor food, drinks and styling to your event.
              Elvina is upstairs, up one flight of stairs.
            </p>
          </div>
          <div className="rooms-grid">
            {ROOMS.map((room) => (
              <a key={room.slug} href={`/functions/${room.slug}`} className="room-card" style={{ display: "block", textDecoration: "none", color: "inherit" }}>
                <div className="room-photo">
                  {room.image ? (
                    <Image src={room.image} alt={room.name} fill sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 400px" />
                  ) : (
                    <div className="room-photo-placeholder">
                      <span className="placeholder-label">PHOTOGRAPHY</span>
                    </div>
                  )}
                </div>
                <div className="room-body">
                  <div className="room-name-row">
                    <h3>{room.name}</h3>
                    <span className="room-cap">{room.capacity}</span>
                  </div>
                  <p>{room.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="event-enquiry">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info" style={{ justifyContent: "flex-start" }}>
              <div>
                <span className="eyebrow" style={{ display: "block", marginBottom: 14 }}>Enquire</span>
                <h3 style={{ marginBottom: 16 }}>Tell us about your event.</h3>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--burnt-sienna)", marginBottom: 24 }}>
                  An estimate of guest numbers is fine. We can work out the date and details together.
                </p>
                <div className="visit-rows" style={{ marginBottom: 0 }}>
                  <div className="visit-row">
                    <span className="icon"><IconPhone /></span>
                    <div className="text"><a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phone}</a></div>
                  </div>
                  <div className="visit-row">
                    <span className="icon"><IconMail /></span>
                    <div className="text"><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></div>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm subjects={["Wedding enquiry", "Private celebration", "Corporate event", "Large group booking", "General enquiry"]} defaultSubject="General enquiry" eventFields />
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <h2>Let&apos;s plan something.</h2>
          <p>
            Whatever the occasion, we&apos;ll find the right corner of Elvina for it.
          </p>
          <div className="cta-strip-actions">
            <a href="#enquire" data-enquiry="footer" className="btn btn-tan">Enquire Now <Arrow /></a>
            <a href="/menu" className="btn btn-outline-light">View Menu</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
