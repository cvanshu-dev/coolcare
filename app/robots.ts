import type { MetadataRoute } from "next";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const sitemap = IS_INDEXABLE ? `${SITE_URL}/sitemap.xml` : undefined;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      // OpenAI search crawler and user-triggered page fetches.
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      // Keep model-training crawlers separate from search retrieval. Search access remains allowed above.
      { userAgent: "GPTBot", disallow: "/" },
      // Other AI-assisted search and retrieval crawlers.
      { userAgent: "Claude-SearchBot", allow: "/" },
      { userAgent: "ClaudeBot", disallow: "/" },
      { userAgent: "Claude-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Perplexity-User", allow: "/" },
      // Google search indexing.
      { userAgent: "Googlebot", allow: "/" },
    ],
    sitemap,
    host: IS_INDEXABLE ? SITE_URL : undefined,
  };
}
