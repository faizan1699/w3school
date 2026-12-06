import type { Chapter } from "@/types/tutorial";
import type { LessonTemplateContent } from "@/components/lesson/types";

export function buildLessonContent(
  language: string,
  languageName: string,
  chapter: Chapter,
): LessonTemplateContent {
  const readingText = [
    chapter.summary,
    ...chapter.content.flatMap((section) => [
      section.heading,
      ...section.description,
      section.example?.description ?? "",
      ...(section.notes ?? []),
      section.exercise?.question ?? "",
      section.exercise?.hint ?? "",
    ]),
  ].join(" ");

  const readingMinutes = Math.max(
    1,
    Math.ceil(
      readingText.trim().split(/\s+/).filter(Boolean).length / 200,
    ),
  );

  return {
    language,
    languageName,
    slug: chapter.slug,
    title: chapter.title,
    summary: chapter.summary,
    readingMinutes,
    sections: chapter.content.map((section, index) => ({
      id: `section-${index}`,
      heading: section.heading,
      language,
      instructions: section.description,
      code: section.example?.code,
      title: section.example?.title,
      description: section.example?.description,
      output: section.example?.output,
      notes: section.notes,
      exercise: section.exercise,
    })),
  };
}
