import type { MetadataRoute } from "next";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const sitemap = IS_INDEXABLE ? `${SITE_URL}/sitemap.xml` : undefined;

  return {
    rules: [
      {
        userAgent: [
          "*",
          "Googlebot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
        ],
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      // Search access is separate from model-training access.
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "ClaudeBot", disallow: "/" },
    ],
    sitemap,
    host: IS_INDEXABLE ? SITE_URL : undefined,
  };
}
