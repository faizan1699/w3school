import { redirect, notFound } from "next/navigation";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

interface PageProps {
  params: Promise<{
    language: string;
  }>;
}

export default async function LanguageIndexPage({ params }: PageProps) {
  const { language } = await params;
  const langConfig = AVAILABLE_LANGUAGES.find((l) => l.slug === language);

  if (!langConfig) {
    notFound();
  }

  redirect(`/tutorials/${language}/${langConfig.defaultChapter}`);
}
