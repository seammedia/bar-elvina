import type { MetadataRoute } from "next";
import { ROOMS, EXCLUSIVE_HIRE } from "@/lib/config";

const BASE = "https://elvina.com.au";
const UPDATED = new Date("2026-07-23");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, lastModified: UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/menu`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/whats-on`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/live-jazz`, lastModified: new Date("2026-11-04"), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/functions`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    ...[...ROOMS, EXCLUSIVE_HIRE].map((r) => ({ url: `${BASE}/functions/${r.slug}`, lastModified: new Date("2026-12-02"), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${BASE}/bottomless`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/contact`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.6 },
    { url: `${BASE}/privacy`, lastModified: new Date("2026-10-28"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
