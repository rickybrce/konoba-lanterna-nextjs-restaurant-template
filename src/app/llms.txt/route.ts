// /llms.txt: a plain-text summary of the website for AI assistants and AI search
// (see https://llmstxt.org). Built from src/content/template.json, so it stays up to date.
import content from "@/content/template.json";
import { faqItems, findString, siteUrl } from "@/lib/structured-data";

export const dynamic = "force-static";

type Json = Record<string, unknown>;
const isObj = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

// Short list of items in a section (services, treatments, tours, menu …)
const itemNames = (section: unknown): string[] => {
  if (!isObj(section)) return [];
  const list = Object.values(section).find((v) => Array.isArray(v) && v.length && v.every(isObj)) as Json[] | undefined;
  return (list ?? [])
    .map((i) => [i.title, i.name, i.label].find((x) => typeof x === "string") as string | undefined)
    .filter((x): x is string => !!x && x.length <= 80)
    .slice(0, 12);
};

export function GET() {
  const c = content as Json;
  const general = (isObj(c.general) ? c.general : {}) as Json;
  const footer = (isObj(c.footer) ? c.footer : {}) as Json;
  const meta = c.meta as { title: string; description: string };
  const url = siteUrl();
  const nav = (Array.isArray(c.nav) ? c.nav : []).filter(isObj) as { title: string; id: string }[];

  const lines: string[] = [`# ${[general.companyName, general.companyTagline].filter(Boolean).join(" ")}`, "", `> ${meta.description}`, ""];
  if (typeof footer.description === "string") lines.push(footer.description, "");

  for (const n of nav) {
    const section = Object.values(c).find((v) => isObj(v) && v.id === n.id);
    const items = itemNames(section);
    lines.push(`## ${n.title}`);
    if (isObj(section) && typeof section.title === "string") lines.push(section.title);
    if (isObj(section) && typeof section.description === "string") lines.push(section.description);
    if (items.length) lines.push(...items.map((i) => `- ${i}`));
    if (url) lines.push(`More: ${url}/#${n.id}`);
    lines.push("");
  }

  const contact = [
    findString("address") && `- Address: ${findString("address")}`,
    findString("phone") && `- Phone: ${findString("phone")}`,
    findString("email") && `- E-mail: ${findString("email")}`,
    url && `- Website: ${url}`,
  ].filter(Boolean) as string[];
  if (contact.length) lines.push("## Contact", ...contact, "");

  const faq = faqItems();
  if (faq.length) lines.push("## FAQ", ...faq.flatMap((i) => [`### ${i.question}`, i.answer, ""]));

  return new Response(lines.join("\n").trim() + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
