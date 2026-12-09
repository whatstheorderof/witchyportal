import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

const BLOCKED_BOTS = ["meta-webindexer", "meta-externalagent", "FacebookBot", "Bytespider", "CCBot", "GPTBot", "Google-Extended", "anthropic-ai", "ClaudeBot", "Amazonbot", "PetalBot", "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot"];

export default function robots(): MetadataRoute.Robots {
  const production = process.env.VERCEL_ENV === "production" || process.env.ALLOW_INDEXING === "true";
  return {
    rules: production
      ? [
          { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/booking/"] },
          // AI crawlers that fetch every page in every language over and over, costing Vercel compute
          // without sending visitors. meta-webindexer alone made ~22,000 requests in 12 hours (Dec 2026).
          // Search engines (Google, Bing, Apple) and AI assistants that link back are still allowed.
          { userAgent: BLOCKED_BOTS, disallow: "/" },
        ]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
