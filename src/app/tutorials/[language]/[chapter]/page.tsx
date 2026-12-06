import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const revalidate = 3600;

import LessonTemplate from "@/components/lesson/LessonTemplate";
import { buildLessonContent } from "@/lib/lesson-content";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

interface PageProps {
  params: Promise<{
    language: string;
    chapter: string;
  }>;
}

export async function generateStaticParams() {
  return AVAILABLE_LANGUAGES.flatMap((language) =>
    (TUTORIALS_BY_LANGUAGE[language.slug] ?? []).map((chapter) => ({
      language: language.slug,
      chapter: chapter.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { language, chapter } = await params;
  const currentLang = AVAILABLE_LANGUAGES.find((l) => l.slug === language);
  const currentChapter = TUTORIALS_BY_LANGUAGE[language]?.find(
    (c) => c.slug === chapter,
  );

  if (!currentLang || !currentChapter) {
    return { title: "Lesson not found" };
  }

  return {
    title: `${currentChapter.title} - ${currentLang.name} Tutorial`,
    description: currentChapter.summary,
  };
}

export default async function TutorialChapterPage({ params }: PageProps) {
  const { language, chapter } = await params;

  const currentLang = AVAILABLE_LANGUAGES.find((l) => l.slug === language);
  if (!currentLang) {
    notFound();
  }

  const chapters = TUTORIALS_BY_LANGUAGE[language];
  if (!chapters || chapters.length === 0) {
    notFound();
  }

  const currentChapterIndex = chapters.findIndex((c) => c.slug === chapter);
  if (currentChapterIndex === -1) {
    notFound();
  }

  const currentChapter = chapters[currentChapterIndex];
  const prevChapter =
    currentChapterIndex > 0 ? chapters[currentChapterIndex - 1] : null;
  const nextChapter =
    currentChapterIndex < chapters.length - 1
      ? chapters[currentChapterIndex + 1]
      : null;

  return (
    <LessonTemplate
      content={buildLessonContent(language, currentLang.name, currentChapter)}
      chapters={chapters}
      prevChapter={prevChapter}
      nextChapter={nextChapter}
      chapterPath={`${language}/${chapter}`}
    />
  );
}
