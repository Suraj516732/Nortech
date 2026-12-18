import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * Crawl rules for search + generative engines.
 * AI bots are allowed so GEO sources can cite NORTECH accurately from public pages and llms.txt.
 */
export default function robots(): MetadataRoute.Robots {
  const disallowApi = ["/api/"];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: disallowApi },
      { userAgent: "GPTBot", allow: "/", disallow: disallowApi },
      { userAgent: "ChatGPT-User", allow: "/", disallow: disallowApi },
      { userAgent: "Google-Extended", allow: "/", disallow: disallowApi },
      { userAgent: "PerplexityBot", allow: "/", disallow: disallowApi },
      { userAgent: "ClaudeBot", allow: "/", disallow: disallowApi },
      { userAgent: "Anthropic-AI", allow: "/", disallow: disallowApi },
    ],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
    host: site.url,
  };
}
