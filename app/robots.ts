import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * Crawl rules for search + generative engines.
 * Sitemap always points at https://nofal.in even when this file is served from a preview host.
 */
export default function robots(): MetadataRoute.Robots {
  const disallowApi = ["/api/", "/why-us"];
  const aiAgents = [
    "Googlebot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "Google-Extended",
    "PerplexityBot",
    "ClaudeBot",
    "Anthropic-AI",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: disallowApi },
      ...aiAgents.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: disallowApi,
      })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
