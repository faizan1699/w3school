import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { lastModified: new Date(), url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { lastModified: new Date(), url: `${siteUrl}/exercises`, changeFrequency: "weekly", priority: 0.8 },
    { lastModified: new Date(), url: `${siteUrl}/progress`, changeFrequency: "monthly", priority: 0.7 },
    { lastModified: new Date(), url: `${siteUrl}/certificates`, changeFrequency: "monthly", priority: 0.7 },
    { lastModified: new Date(), url: `${siteUrl}/reports`, changeFrequency: "monthly", priority: 0.6 },
    { lastModified: new Date(), url: `${siteUrl}/bookmarks`, changeFrequency: "monthly", priority: 0.6 },
  ];
}

// claymorphism: applied to src\app\sitemap.ts
