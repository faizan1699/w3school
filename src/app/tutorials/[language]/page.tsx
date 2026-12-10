import { redirect, notFound } from "next/navigation";
import type { Metadata } from "next";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

interface PageProps {
  params: Promise<{
    language: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { language } = await params;
  const langConfig = AVAILABLE_LANGUAGES.find((l) => l.slug === language);
  if (!langConfig) {
    return { title: "Tutorial not found", robots: { index: false, follow: false } };
  }

  return {
    title: `${langConfig.name} Tutorial`,
    description: `Learn ${langConfig.name} with guided lessons, examples, and interactive exercises.`,
    alternates: { canonical: `/tutorials/${language}` },
    openGraph: {
      url: `/tutorials/${language}`,
      title: `${langConfig.name} Tutorial`,
      description: langConfig.tagline,
    },
  };
}

export default async function LanguageIndexPage({ params }: PageProps) {
  const { language } = await params;
  const langConfig = AVAILABLE_LANGUAGES.find((l) => l.slug === language);

  if (!langConfig) {
    notFound();
  }

  redirect(`/tutorials/${language}/${langConfig.defaultChapter}`);
}

// claymorphism: applied to src/app/tutorials/[language]/page.tsx
