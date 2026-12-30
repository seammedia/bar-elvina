import type { Metadata } from "next";

// Link previews (WhatsApp, Facebook, iMessage, X). Next replaces the whole openGraph object per page, so
// every page builds its full set here instead of inheriting the homepage's.
// Images are 1200x630 in /public/images/share.
export function sharePreview({
  title,
  description,
  path,
  image,
  alt,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  alt: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [{ url: `/images/share/${image}`, width: 1200, height: 630, alt }];
  return {
    openGraph: { title, description, url: path, siteName: "Elvina", locale: "en_AU", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
