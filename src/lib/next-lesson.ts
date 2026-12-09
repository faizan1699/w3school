import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

export interface NextLesson {
  languageSlug: string;
  languageName: string;
  chapterSlug: string;
  chapterTitle: string;
  href: string;
}

function lessonFor(
  languageSlug: string,
  chapterSlug: string,
): NextLesson | null {
  const language = AVAILABLE_LANGUAGES.find((item) => item.slug === languageSlug);
  const chapter = TUTORIALS_BY_LANGUAGE[languageSlug]?.find(
    (item) => item.slug === chapterSlug,
  );

  if (!language || !chapter) {
    return null;
  }

  return {
    languageSlug,
    languageName: language.name,
    chapterSlug,
    chapterTitle: chapter.title,
    href: `/tutorials/${languageSlug}/${chapterSlug}`,
  };
}

export function getNextLesson(
  completedChapters: Set<string>,
  recentChapters: string[],
): NextLesson | null {
  const mostRecentPath = recentChapters[0];
  if (mostRecentPath) {
    const [, section, languageSlug, chapterSlug] = mostRecentPath.split("/");
    if (
      section === "tutorials" &&
      languageSlug &&
      chapterSlug &&
      !completedChapters.has(chapterSlug)
    ) {
      const recentLesson = lessonFor(languageSlug, chapterSlug);
      if (recentLesson) {
        return recentLesson;
      }
    }
  }

  const orderedLanguages = [...AVAILABLE_LANGUAGES];
  const recentLanguageSlug = mostRecentPath?.split("/")[2];
  if (recentLanguageSlug) {
    const recentIndex = orderedLanguages.findIndex(
      (language) => language.slug === recentLanguageSlug,
    );
    if (recentIndex > 0) {
      const [recentLanguage] = orderedLanguages.splice(recentIndex, 1);
      orderedLanguages.unshift(recentLanguage);
    }
  }

  for (const language of orderedLanguages) {
    const nextChapter = (TUTORIALS_BY_LANGUAGE[language.slug] ?? []).find(
      (chapter) => !completedChapters.has(chapter.slug),
    );
    if (nextChapter) {
      return {
        languageSlug: language.slug,
        languageName: language.name,
        chapterSlug: nextChapter.slug,
        chapterTitle: nextChapter.title,
        href: `/tutorials/${language.slug}/${nextChapter.slug}`,
      };
    }
  }

  return null;
}
