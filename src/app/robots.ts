// /robots.txt: lets search engines and AI crawlers index the site and points them to the sitemap
import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/structured-data";

export const dynamic = "force-static";

// AI search bots named explicitly, so the site can be found and cited in AI answers
const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot",
  "CCBot", "meta-externalagent", "Amazonbot", "DuckAssistBot", "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  const url = siteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, allow: "/" },
    ],
    ...(url ? { sitemap: `${url}/sitemap.xml`, host: url } : {}),
  };
}
