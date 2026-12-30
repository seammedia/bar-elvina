import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { WhatsOn } from "@/components/whats-on";
import { HolidayStrip } from "@/components/holiday-strip";
import { Arrow } from "@/components/icons";
import { BOOKING_URL, BUSINESS, currentWhatsOnEvents } from "@/lib/config";
import { sharePreview } from "@/lib/share";

// While a one-off event is coming up, a shared link shows that event's poster and details.
export function generateMetadata(): Metadata {
  const title = "What's On in Avalon Beach | Elvina";
  const description = "Book Aperitivo Time and $33 Wagyu Wednesday at Elvina in Avalon Beach.";
  const next = currentWhatsOnEvents().find((event) => event.shareImage);
  return {
    title,
    description,
    alternates: { canonical: "/whats-on" },
    ...sharePreview({
      title: next ? `${next.name} | What's On at Elvina` : title,
      description: next ? `${next.when}. ${next.description}` : description,
      path: "/whats-on",
      image: next?.shareImage ?? "toast.jpg",
      alt: next?.alt ?? "Two margaritas raised in a toast on the terrace at Elvina",
    }),
  };
}

// Re-render hourly so dated events drop off after their date.
export const revalidate = 3600;

export default function WhatsOnPage() {
  const eventJsonLd = currentWhatsOnEvents().map((event) => ({
    "@context": "https://schema.org",
    "@type": event.startDate ? "Event" : "EventSeries",
    ...(event.startDate ? { startDate: event.startDate, ...(event.endUnconfirmed ? {} : { endDate: event.until }) } : {}),
    name: event.name,
    description: event.description,
    image: `https://elvina.com.au${event.image}`,
    url: `https://elvina.com.au/whats-on#${event.slug}`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: BUSINESS.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Level One, 50 Old Barrenjoey Rd",
        addressLocality: "Avalon Beach",
        addressRegion: "NSW",
        postalCode: "2107",
        addressCountry: "AU",
      },
    },
    organizer: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: "https://elvina.com.au",
    },
    // The venue is the performer unless a confirmed act is named (NYE DJs unconfirmed).
    performer: event.performer
      ? { "@type": "PerformingGroup", name: event.performer }
      : { "@type": "Organization", name: BUSINESS.name, url: "https://elvina.com.au" },
    offers: {
      "@type": "Offer",
      url: event.bookingClosed ? `https://elvina.com.au/whats-on#${event.slug}` : event.bookingUrl,
      availability: event.bookingClosed ? "https://schema.org/InStoreOnly" : "https://schema.org/InStock",
      ...(event.onSaleFrom ? { validFrom: event.onSaleFrom } : {}),
      ...(event.priceValue !== undefined
        ? { price: event.priceValue, priceCurrency: "AUD" }
        : {}),
    },
    ...(event.schedules
      ? {
          eventSchedule: event.schedules.map((schedule) => ({
            "@type": "Schedule",
            repeatFrequency: "P1W",
            byDay: schedule.days.map((day) => `https://schema.org/${day}`),
            startTime: schedule.start,
            ...(schedule.end ? { endTime: schedule.end } : {}),
          })),
        }
      : {}),
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <PageHeader
        eyebrow="What's On"
        title="A reason for every day in Avalon Beach."
        description="Explore the details, check the price and book each Elvina offer directly."
      />
      <HolidayStrip />
      <WhatsOn eagerFirstPoster />

      <section className="cta-strip">
        <div className="container">
          <h2>Lock in a sitting.</h2>
          <p>
            Specials move quickly. For tables, you can make a booking, or
            try your luck and walk in at the bar.
          </p>
          <div className="cta-strip-actions">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-tan"
            >
              Book a Table <Arrow />
            </a>
            <a href="/menu" className="btn btn-outline-light">View Menu</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
