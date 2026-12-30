import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { IconMail, IconPhone, Arrow } from "@/components/icons";
import { ROOMS, EXCLUSIVE_HIRE, BUSINESS, BOOKING_URL } from "@/lib/config";
import { sharePreview } from "@/lib/share";

// One page per space (Lucas, 2 Dec 2026: "EACH space as its own page"), plus whole-venue hire.
type Space = {
  slug: string; name: string; seated: number; standing: number; image: string; shareImage: string; gallery: string[];
  intro: string; bestFor: string[]; notes: string[]; bookTable: boolean; plan?: string;
};

const SPACES: Space[] = [
  ...ROOMS,
  { ...EXCLUSIVE_HIRE, gallery: [], notes: ["Every space, completely private", "Available Mondays and Tuesdays too"], bookTable: false },
];

const find = (slug: string) => SPACES.find((s) => s.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return SPACES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const space = find(slug);
  if (!space) return {};
  const title = `${space.name} | Functions in Avalon Beach | Elvina`;
  const description = `${space.name} at Elvina, Avalon Beach: seats ${space.seated}, stands ${space.standing}. ${space.bestFor.join(", ")}. Enquire online.`;
  const path = `/functions/${space.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...sharePreview({ title, description, path, image: space.shareImage, alt: `${space.name} at Elvina, Avalon Beach` }),
  };
}

const h2 = {
  fontFamily: "var(--display)", fontWeight: 500, fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "0.02em",
  textTransform: "uppercase" as const, color: "var(--burnt-sienna)", margin: "0 0 18px", lineHeight: 1.1,
};
const body = { fontSize: 16, lineHeight: 1.7, color: "var(--burnt-sienna)" };

export default async function SpacePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const space = find(slug);
  if (!space) notFound();
  const others = SPACES.filter((s) => s.slug !== space.slug);
  const photos = [space.image, ...space.gallery];

  return (
    <>
      <Nav />
      <PageHeader eyebrow="Events & Functions" title={`${space.name}.`} description={space.intro} />

      <section className="section-pad-sm">
        <div className="container">
          {space.plan ? (
            // Wide banner plus the function pack floor plan with this room highlighted (Lucas, 17 Dec 2026).
            <div className="space-banner">
              <div className="space-banner-photo">
                <Image src={space.image} alt={`${space.name} at Elvina, Avalon Beach`} fill priority sizes="(max-width: 980px) 100vw, 900px" />
              </div>
              <figure className="space-banner-plan">
                <Image src={space.plan} alt={`Elvina floor plan with the ${space.name} highlighted`} width={1184} height={2022} sizes="(max-width: 980px) 100vw, 320px" />
              </figure>
            </div>
          ) : (
            <div className="rooms-grid">
              {photos.map((src) => (
                <div key={src} className="room-card">
                  <div className="room-photo">
                    <Image src={src} alt={`${space.name} at Elvina, Avalon Beach`} fill sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 400px" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-pad-sm" style={{ background: "var(--paper)" }}>
        <div className="container">
          <div className="functions-intro">
            <div className="rooms-head" style={{ maxWidth: 560, marginBottom: 0 }}>
              <span className="eyebrow">The Space</span>
              <h2 style={h2}>Seats {space.seated}. Stands {space.standing}.</h2>
              <ul style={{ ...body, margin: "0 0 24px", paddingLeft: 18 }}>
                {space.notes.map((n) => <li key={n}>{n}</li>)}
              </ul>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="#enquire" data-enquiry="space" className="btn btn-tan btn-lg">Enquire about this space <Arrow /></a>
                {space.bookTable && <a href={BOOKING_URL} className="btn btn-outline btn-lg">Book a table</a>}
              </div>
            </div>
            <div className="occasions">
              {space.bestFor.map((b) => (
                <div key={b} className="occasion"><h4>{b}</h4></div>
              ))}
            </div>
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
                <p style={{ ...body, fontSize: 15, marginBottom: 24 }}>
                  Let us know roughly how many guests you expect for {space.name}. The date can come later.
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
            <ContactForm
              subjects={[`${space.name} enquiry`, "Wedding enquiry", "Private celebration", "Corporate event", "General enquiry"]}
              defaultSubject={`${space.name} enquiry`}
              space={space.name}
              eventFields
            />
          </div>
        </div>
      </section>

      <section className="section-pad-sm" style={{ background: "var(--paper)" }}>
        <div className="container">
          <span className="eyebrow">Other spaces</span>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
            {others.map((o) => (
              <a key={o.slug} href={`/functions/${o.slug}`} className="btn btn-outline">{o.name}</a>
            ))}
            <Link href="/functions" className="btn btn-outline">All functions</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
