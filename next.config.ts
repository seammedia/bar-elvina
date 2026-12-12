import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old WordPress site URLs (pre July 2026) still in Google's index -
    // send each to its closest new page so stale search results land well.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www[.]elvina[.]com[.]au" }],
        destination: "https://elvina.com.au/:path*",
        permanent: true,
      },
      { source: "/happenings", destination: "/whats-on", permanent: true },
      { source: "/parties-groups", destination: "/functions", permanent: true },
      { source: "/catering", destination: "/functions", permanent: true },
      { source: "/a-mediterranean-retreat", destination: "/about", permanent: true },
      { source: "/our-story", destination: "/about", permanent: true },
      { source: "/festive-trading-hours", destination: "/contact", permanent: true },
      { source: "/poker-night-competition", destination: "/whats-on", permanent: true },
      { source: "/tasting-australia-degustation", destination: "/menu", permanent: true },
      // Bottomless paused 2 Dec 2026 (Lucas: "remove the tab altogether and it will come back in daylight savings")
      { source: "/bottomless", destination: "/whats-on", permanent: false },
      { source: "/bottomless-lunch", destination: "/whats-on", permanent: false },
      { source: "/menus/bottomless.pdf", destination: "/menu", permanent: false },
      // Thursday jazz and Sunday music acts ended 7 Dec 2026
      { source: "/live-jazz", destination: "/whats-on", permanent: true },
      // Old uploaded menu PDFs / posters (e.g. Elvina-Menu.pdf sitelink)
      { source: "/wp-content/:path*", destination: "/menu", permanent: true },
      // French Fridays and Vino Vinyl Fridays ended 10 Dec 2026 (Lucas): old poster images go to What's On
      { source: "/images/whatson-french-fridays-2026-11.jpg", destination: "/whats-on", permanent: false },
      { source: "/images/whatson-vinyl.jpg", destination: "/whats-on", permanent: false },
      // Canapé menu removed 30 Nov 2026 (Lucas): canapés are in the Functions Pack only
      { source: "/menus/canapes.pdf", destination: "/functions", permanent: false },
    ];
  },
};

export default nextConfig;
