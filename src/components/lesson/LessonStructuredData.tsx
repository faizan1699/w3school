import { AUTHOR } from "@/data/author";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? AUTHOR.repo;

export default function LessonStructuredData({
  languageSlug,
  languageName,
  chapterSlug,
  chapterTitle,
}: {
  languageSlug: string;
  languageName: string;
  chapterSlug: string;
  chapterTitle: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: languageName,
        item: `${SITE_URL}/tutorials/${languageSlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: chapterTitle,
        item: `${SITE_URL}/tutorials/${languageSlug}/${chapterSlug}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
