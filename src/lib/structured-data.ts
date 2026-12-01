// Structured data (schema.org JSON-LD) built from src/content/template.json.
// Google and AI search tools (ChatGPT, Perplexity, Google AI answers) read it to understand
// who the business is, where it is and what it offers. You normally don't need to edit this file:
// update the texts in template.json and set SITE_URL in .env.local (NEXT_PUBLIC_SITE_URL).
import content from "@/content/template.json";
import { SCHEMA_TYPE } from "./site";

type Json = Record<string, unknown>;
const isObj = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

// What a real value looks like (so labels such as "Phone" are skipped)
const VALID: Record<string, (s: string) => boolean> = {
  phone: (s) => /\d{3}/.test(s),
  email: (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s),
  address: (s) => /\d/.test(s) && s.length > 5,
};

const search = (key: string, v: unknown, ok: (s: string) => boolean): string | undefined => {
  if (isObj(v)) {
    const own = v[key];
    if (typeof own === "string" && own && ok(own)) return own;
    for (const x of Object.values(v)) {
      const found = search(key, x, ok);
      if (found) return found;
    }
  } else if (Array.isArray(v)) {
    for (const x of v) {
      const found = search(key, x, ok);
      if (found) return found;
    }
  }
  return undefined;
};

// Value of a field such as "address", "phone" or "email": footer first, then the top bar, then anywhere
export function findString(key: string): string | undefined {
  const c = content as Json;
  const ok = VALID[key] ?? ((s: string) => s.length > 0);
  return search(key, c.footer, ok) ?? search(key, c.topbar, ok) ?? search(key, c, ok);
}

// Questions and answers from the FAQ section, if the template has one
export function faqItems(): { question: string; answer: string }[] {
  const faq = (content as Json).faq;
  if (!isObj(faq) || !Array.isArray(faq.items)) return [];
  return faq.items.filter(
    (i): i is { question: string; answer: string } => isObj(i) && typeof i.question === "string" && typeof i.answer === "string",
  );
}

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");

export function structuredData() {
  const c = content as Json;
  const general = (isObj(c.general) ? c.general : {}) as Json;
  const footer = (isObj(c.footer) ? c.footer : {}) as Json;
  const meta = c.meta as { title: string; description: string };
  const url = siteUrl() || undefined;
  const social = Array.isArray(footer.social)
    ? footer.social.map((s) => (isObj(s) ? s.href : null)).filter((h): h is string => typeof h === "string" && h.startsWith("http"))
    : [];
  const hours = Array.isArray(footer.hours)
    ? footer.hours.filter(isObj).map((h) => `${h.day}: ${h.time}`)
    : [];

  const business = {
    "@context": "https://schema.org",
    "@type": SCHEMA_TYPE,
    name: [general.companyName, general.companyTagline].filter(Boolean).join(" "),
    description: meta.description,
    ...(url ? { url, image: `${url}${findString("image") ?? ""}` } : {}),
    ...(findString("phone") ? { telephone: findString("phone") } : {}),
    ...(findString("email") ? { email: findString("email") } : {}),
    ...(findString("address") ? { address: { "@type": "PostalAddress", streetAddress: findString("address") } } : {}),
    ...(hours.length ? { openingHours: hours } : {}),
    ...(social.length ? { sameAs: social } : {}),
  };

  const faq = faqItems();
  const faqPage = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((i) => ({ "@type": "Question", name: i.question, acceptedAnswer: { "@type": "Answer", text: i.answer } })),
      }
    : null;

  return [business, ...(faqPage ? [faqPage] : [])];
}

export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
