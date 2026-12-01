import type { Metadata } from "next";
import Template from "@/templates/restaurant/Restaurant";
import content from "@/content/template.json";
import { findString, jsonLd, siteUrl, structuredData } from "@/lib/structured-data";

// Share image: the first image in the content (usually the hero photo)
const image = findString("image");

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL so canonical, hreflang and share image URLs are absolute
  ...(siteUrl() ? { metadataBase: new URL(siteUrl()) } : {}),
  title: content.meta.title,
  description: content.meta.description,
  // Canonical URL and hreflang (English; x-default for all other visitors). Add languages here if you translate the site.
  alternates: { canonical: "/", languages: { en: "/", "x-default": "/" } },
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    url: "/",
    siteName: content.general.companyName,
    locale: "en_US",
    type: "website",
    ...(image ? { images: [{ url: image, alt: content.meta.title }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.title,
    description: content.meta.description,
    ...(image ? { images: [image] } : {}),
  },
};

export default function Home() {
  return (
    <>
      {/* Structured data for Google and AI search (built from template.json) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData()) }} />
      <Template content={content} locale="en" />
    </>
  );
}
