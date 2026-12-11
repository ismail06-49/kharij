import type { MetadataRoute } from "next";
import { categories } from "./data/catalog";
import { getSiteUrl } from "./lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) {
    // Avoid publishing sitemap entries with a placeholder or local origin.
    return [];
  }

  return [
    { url: siteUrl.toString(), priority: 1 },
    ...categories.map(({ slug }) => ({
      url: new URL(`/categories/${slug}`, siteUrl).toString(),
      priority: 0.8,
    })),
  ];
}
