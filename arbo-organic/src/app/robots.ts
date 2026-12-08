import type { MetadataRoute } from "next";
import { SITE_URL as base } from "@/lib/seo";

const PRIVATE = ["/api/checkout", "/api/newsletter", "/success", "/cancel"];

/**
 * Search engines and AI assistants are welcomed by name. "*" already allows them, but naming them
 * makes the choice explicit and stops a future blanket rule from shutting them out by accident.
 * - Google: Googlebot (Search), Google-Extended (Gemini answers)
 * - Bing: Bingbot (also feeds ChatGPT search and Copilot)
 * - OpenAI: OAI-SearchBot (ChatGPT search results), ChatGPT-User (pages a user asks about), GPTBot (training)
 * - Anthropic: Claude-SearchBot, Claude-User, ClaudeBot
 * - Perplexity: PerplexityBot, Perplexity-User
 * - Apple: Applebot, Applebot-Extended
 * Grok (xAI) and any other assistant are covered by "*".
 */
const AI_AND_SEARCH_BOTS = [
  "Googlebot", "Google-Extended", "Bingbot",
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "PerplexityBot", "Perplexity-User",
  "Applebot", "Applebot-Extended", "DuckDuckBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: PRIVATE },
      { userAgent: "*", allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
