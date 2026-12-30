import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { sampleObituaries } from "@/data/tributes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const now = new Date();

  const tributeEntries: MetadataRoute.Sitemap = sampleObituaries.map(
    (item) => ({
      url: `${base}/tributes/${item.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    })
  );

  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/tributes`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    ...tributeEntries,
  ];
}
