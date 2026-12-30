import type { Metadata } from "next";
import { MobileActions } from "@/components/mobile-actions";
import { GoogleTag } from "@/components/google-tag";
import { MetaPixel } from "@/components/meta-pixel";
import { SitePopup } from "@/components/site-popup";
import { BOOKING_URL, BUSINESS } from "@/lib/config";
import { sharePreview } from "@/lib/share";
import "./globals.css";

// The footer is on every page and shows dated one-off hours, so all pages refresh hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  metadataBase: new URL("https://elvina.com.au"),
  title: "Restaurant and Bar in Avalon Beach | Elvina",
  description:
    "Elvina is a coastal Mediterranean restaurant and bar in Avalon Beach on Sydney's Northern Beaches. Book lunch, dinner, drinks or a private event.",
  keywords: [
    "restaurant Avalon Beach",
    "Avalon Beach restaurant",
    "Northern Beaches bar",
    "wedding venue Avalon",
    "private dining Northern Beaches",
  ],
  ...sharePreview({
    title: "Restaurant and Bar in Avalon Beach | Elvina",
    description:
      "Coastal Mediterranean restaurant and bar in Avalon Beach. Lunch, dinner, drinks and private events.",
    path: "/",
    image: "terrace.jpg",
    alt: "The dining terrace at Elvina, Avalon Beach",
  }),
  // Meta domain verification for the "Elvina" business portfolio (2595833570869622), 22 Oct 2026.
  // Google: Search Console property https://elvina.com.au/ for contact@seammedia.com.au, 28 Oct 2026.
  verification: {
    google: "_8ZPSXbqmTgf_0T5U50JUoABUugnWtFSMCNHrT12BPU",
    other: { "facebook-domain-verification": "ot0nvd6cuzal6x493ffsnkxkshthqg" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "BarOrPub"],
    name: BUSINESS.name,
    alternateName: "Bar Elvina",
    url: "https://elvina.com.au",
    image: "https://elvina.com.au/images/hero-terrace.jpg",
    hasMenu: "https://elvina.com.au/menu",
    acceptsReservations: BOOKING_URL,
    telephone: BUSINESS.phoneTel,
    email: BUSINESS.email,
    servesCuisine: "Coastal Mediterranean",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Level One, 50 Old Barrenjoey Rd",
      addressLocality: "Avalon Beach",
      addressRegion: "NSW",
      postalCode: "2107",
      addressCountry: "AU",
    },
    sameAs: [BUSINESS.instagram],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <MobileActions />
        <GoogleTag />
        <MetaPixel />
        <SitePopup />
      </body>
    </html>
  );
}
