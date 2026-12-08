import type { MetadataRoute } from "next";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { lastModified, url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { lastModified, url: `${siteUrl}/courses`, changeFrequency: "weekly", priority: 0.9 },
    { lastModified, url: `${siteUrl}/exercises`, changeFrequency: "weekly", priority: 0.8 },
    { lastModified, url: `${siteUrl}/quizzes`, changeFrequency: "weekly", priority: 0.8 },
    { lastModified, url: `${siteUrl}/progress`, changeFrequency: "monthly", priority: 0.7 },
    { lastModified, url: `${siteUrl}/certificates`, changeFrequency: "monthly", priority: 0.7 },
    { lastModified, url: `${siteUrl}/reports`, changeFrequency: "monthly", priority: 0.6 },
    { lastModified, url: `${siteUrl}/bookmarks`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const tutorialRoutes: MetadataRoute.Sitemap = AVAILABLE_LANGUAGES.flatMap(
    (language) => [
      {
        lastModified,
        url: `${siteUrl}/tutorials/${language.slug}/${language.defaultChapter}`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      },
      ...(TUTORIALS_BY_LANGUAGE[language.slug] ?? []).map((chapter) => ({
        lastModified,
        url: `${siteUrl}/tutorials/${language.slug}/${chapter.slug}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ],
  );

  const quizRoutes: MetadataRoute.Sitemap = AVAILABLE_LANGUAGES.map(
    (language) => ({
      lastModified,
      url: `${siteUrl}/quizzes/${language.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticRoutes, ...tutorialRoutes, ...quizRoutes];
}
