// /sitemap.xml: list of pages for search engines. Add an entry here when you add a new page.
// Set NEXT_PUBLIC_SITE_URL (see .env.example) so the addresses are absolute.
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/structured-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl() || "http://localhost:3000";
  return [{ url: `${url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
