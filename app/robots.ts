import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Crawlers that feed AI training/indexing rather than send visitors.
// The Vercel firewall also blocks these; asking politely here stops the
// well-behaved ones from requesting at all.
const BLOCKED_BOTS = [
  "meta-webindexer",
  "meta-externalagent",
  "GPTBot",
  "CCBot",
  "ClaudeBot",
  "anthropic-ai",
  "Bytespider",
  "Amazonbot",
  "Google-Extended",
  "Applebot-Extended",
  "PerplexityBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // ~16.7M possible per-hex pages. (/og stays crawlable: link-preview
        // bots such as Twitterbot honour robots.txt.)
        disallow: "/hex/",
      },
      { userAgent: BLOCKED_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
