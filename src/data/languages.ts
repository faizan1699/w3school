import type { LanguageInfo } from "@/types/tutorial";
import { CORE_LANGUAGES } from "./languages-core";
import { NEW_LANGUAGES } from "./languages-new";
import { EXISTING_LANGUAGE_METADATA } from "./language-metadata";

const BASE_AVAILABLE_LANGUAGES: LanguageInfo[] = [
  ...CORE_LANGUAGES,
  ...NEW_LANGUAGES,
];

export const AVAILABLE_LANGUAGES: LanguageInfo[] =
  BASE_AVAILABLE_LANGUAGES.map((language) => {
    const metadata = EXISTING_LANGUAGE_METADATA[language.id];
    if (!metadata) {
      return language;
    }

    return {
      ...language,
      category: metadata.category,
      level: metadata.level,
      advancedTopics: metadata.advancedTopics,
      chaptersCount: language.chaptersCount + (metadata.extraChapter ? 1 : 0),
    };
  });
