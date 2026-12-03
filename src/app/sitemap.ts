import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Update a page's date here when its content changes meaningfully.
const PAGES: { path: string; updated: string; priority: number }[] = [
  { path: "", updated: "2026-12-03", priority: 1 },
  { path: "/create", updated: "2026-12-03", priority: 0.9 },
  { path: "/privacy", updated: "2026-12-01", priority: 0.3 },
  { path: "/terms", updated: "2026-12-01", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, updated, priority }) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(updated),
    priority,
  }));
}
