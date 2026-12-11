import type { MetadataRoute } from "next";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!IS_INDEXABLE) return [];

  const routes = [
    "",
    "/about",
    "/services",
    "/services/ac-repair",
    "/services/ac-installation",
    "/services/ac-cleaning",
    "/services/ac-maintenance",
    "/why-choose-us",
    "/faqs",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
