# AI guide: Restaurant website template (Konoba Lanterna)

This file tells AI coding assistants how this project is built and how to change it safely.
Tools such as Claude Code (CLAUDE.md), Cursor, Codex and Copilot (AGENTS.md) load it automatically.
You can also paste it into ChatGPT together with your request.

## Stack

- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3
- One page: `src/app/page.tsx` renders `src/templates/restaurant/Restaurant.tsx`
- No database, no CMS, no backend. Forms open the visitor's e-mail program (mailto).

## Where things are

| What | File |
| --- | --- |
| **All texts, prices, contact details, image paths, SEO title/description** | `src/content/template.json` |
| Page layout and sections (one function per section) | `src/templates/restaurant/Restaurant.tsx` |
| Shared components (header, photo, forms, price tabs, map …) | `src/template-kit/` |
| Colour palettes and the active palette | `src/template-kit/palettes.ts`, `ACTIVE_PALETTE` in `src/template-kit/ColorSwitcher.tsx` |
| Heading font (Cormorant Garamond) | `src/template-kit/fonts.css` + the `@fontsource` import in the template file |
| Photos | `public/images/restaurant/` |
| Structured data for Google / AI search (schema.org) | `src/lib/structured-data.ts` (built from template.json), type in `src/lib/site.ts` |
| Plain-text summary for AI assistants | `/llms.txt`, built by `src/app/llms.txt/route.ts` from template.json |
| robots.txt and sitemap.xml | `src/app/robots.ts`, `src/app/sitemap.ts` (add new pages to the sitemap) |
| SEO meta tags: title, description, canonical, hreflang, Open Graph, Twitter card | `metadata` in `src/app/page.tsx` (texts come from `meta` in template.json) |

## Content file (src/content/template.json)

Top-level keys: `meta`, `general`, `nav`, `cta`, `hero`, `about`, `dishes`, `menu`, `events`, `gallery`, `testimonials`, `reservation`, `footer`.

- `meta`: page title and description for Google.
- `general`: company name, tagline and small UI labels.
- `nav`: menu items. Each `id` must match the `id` of a section.
- Sections: `hero`, `about`, `dishes`, `menu`, `events`, `gallery`, `testimonials`, `reservation`.
- `footer`: description, address, phone, e-mail, social links.

Menu: About (#about), Menu (#menu), Events (#events), Gallery (#gallery), Contact (#reservation).

The TypeScript type of the content is inferred from this JSON file
(`export type ...Content = typeof import("@/content/template.json")` in the template component),
so adding a key is fine, but **renaming or removing a key requires updating the component** that reads it.

## Rules for changes

1. **Change texts only in template.json.** Do not hard-code texts in components.
2. Keep the JSON valid (double quotes, no trailing commas) and keep the same structure for lists.
3. Images: put files in `public/images/restaurant/` and reference them as `/images/restaurant/name.jpg`.
   An empty `"image": ""` shows a placeholder with the recommended size from `imageLabel`.
4. Colours: never hard-code a theme colour. Use the Tailwind tokens `brand`, `accent`, `on-brand`, `on-accent`
   (e.g. `bg-brand text-on-brand`, `text-brand`, `bg-brand/10`). Palettes are RGB channels, e.g. `"37 99 235"`.
   This template has 5 palettes; switch with `ACTIVE_PALETTE` (0 to 4).
5. New section: add its content to template.json, a small function component in the template file
   (`function Name({ c }: { c: Content })`), render it in the main component, and add a `nav` item if it needs a menu link.
   Sections with an anchor use `id={...}` and `className="scroll-mt-20 ..."`.
6. Use `Photo` from `@/template-kit/Photo` for images and `Reveal` from `@/template-kit/Reveal` for scroll animations.
7. Do not add tracking scripts or third-party embeds without a cookie consent (see `MapEmbed` for an example).
8. After changes run `npm run build` and fix any TypeScript errors.

## Example requests

- "Turn this into a website for a bakery called Zlatno Zrno in Ljubljana. Rewrite all texts in template.json,
  keep the structure, and use bakery-related services and prices."
- "Translate all texts in template.json into German."
- "Remove the testimonials section and its menu item."
- "Add a Team section with three people after the About section, in the same style as the other sections."
- "Use palette 2 and change the heading font to Lora (install @fontsource/lora and update fonts.css)."
- "Replace the demo address, phone and e-mail with: …"

## Before publishing

- Replace all demo texts, names, addresses, phone numbers and photos (the demo company is fictional).
- Set `NEXT_PUBLIC_SITE_URL` (see .env.example) so structured data and llms.txt contain your real address.
- Check `meta.title` and `meta.description` in template.json.

Template from https://www.rickyswebtemplates.com/free-web-templates/restaurant · License: LICENSE.txt
