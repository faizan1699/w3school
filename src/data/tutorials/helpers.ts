import type { Chapter } from "@/types/tutorial";

export interface LessonExerciseSeed {
  question: string;
  codeSnippet: string;
  correctAnswer: string;
  hint: string;
}

export interface LessonSectionSeed {
  heading: string;
  description: string[];
  code: string;
  output?: string;
  notes?: string[];
  exercise?: LessonExerciseSeed;
}

export interface ChapterSeed {
  id: string;
  title: string;
  section: string;
  summary: string;
  sections: LessonSectionSeed[];
}

export function createChapter(seed: ChapterSeed): Chapter {
  return {
    id: seed.id,
    slug: seed.id,
    title: seed.title,
    section: seed.section,
    summary: seed.summary,
    content: seed.sections.map((section) => ({
      heading: section.heading,
      description: section.description,
      example: {
        title: `${section.heading} example`,
        code: section.code,
        output: section.output,
      },
      notes: section.notes,
      exercise: section.exercise,
    })),
  };
}

export function createChapters(seeds: ChapterSeed[]): Chapter[] {
  return seeds.map(createChapter);
}

export function createAdvancedChapter(
  language: string,
  languageName: string,
  summary: string,
  sections: LessonSectionSeed[],
): Chapter {
  return createChapter({
    id: `${language}-advanced`,
    title: `${languageName} Advanced Topics`,
    section: `${languageName} Advanced Topics`,
    summary,
    sections,
  });
}
