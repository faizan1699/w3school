import { AUTHOR } from "@/data/author";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? AUTHOR.repo;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "W3Schools Learning Platform",
      url: SITE_URL,
      founder: {
        "@type": "Person",
        name: AUTHOR.name,
        url: AUTHOR.github,
      },
    },
    {
      "@type": "WebSite",
      name: "W3Schools Learning Platform",
      url: SITE_URL,
      description:
        "Interactive programming tutorials, exercises, quizzes, progress tracking, and verifiable certificates.",
      inLanguage: "en",
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
