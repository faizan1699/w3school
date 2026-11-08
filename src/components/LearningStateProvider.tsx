"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const COMPLETED_CHAPTERS_KEY = "w3school.completed-chapters";
const BOOKMARKED_CHAPTERS_KEY = "w3school.bookmarked-chapters";
const RECENT_CHAPTERS_KEY = "w3school.recent-chapters";
const THEME_KEY = "w3school.theme";
const RECENT_CHAPTER_LIMIT = 5;

type Theme = "light" | "dark";

interface LearningState {
  bookmarkedChapters: Set<string>;
  completedChapters: Set<string>;
  hasLoaded: boolean;
  recentChapters: string[];
  theme: Theme;
  recordRecentChapter: (chapterPath: string) => void;
  clearRecentChapters: () => void;
  toggleChapterComplete: (chapterSlug: string) => void;
  toggleChapterBookmark: (chapterSlug: string) => void;
  toggleTheme: () => void;
}

const LearningStateContext = createContext<LearningState | null>(null);

function readChapterSet(key: string, label: string): Set<string> {
  try {
    const storedValue = localStorage.getItem(key);
    if (!storedValue) {
      return new Set();
    }

    const parsed: unknown = JSON.parse(storedValue);
    if (
      !Array.isArray(parsed) ||
      !parsed.every((item): item is string => typeof item === "string")
    ) {
      throw new Error(`Stored ${label} must be an array of chapter slugs.`);
    }

    return new Set(parsed);
  } catch (error) {
    console.error(`Could not read saved ${label}.`, error);
    return new Set();
  }
}

function readRecentChapters(): string[] {
  try {
    const storedValue = localStorage.getItem(RECENT_CHAPTERS_KEY);
    if (!storedValue) {
      return [];
    }

    const parsed: unknown = JSON.parse(storedValue);
    if (
      !Array.isArray(parsed) ||
      !parsed.every((item): item is string => typeof item === "string")
    ) {
      throw new Error("Stored recent lessons must be an array of chapter paths.");
    }

    return [...new Set(parsed)].slice(0, RECENT_CHAPTER_LIMIT);
  } catch (error) {
    console.error("Could not read recently viewed lessons.", error);
    return [];
  }
}

export function LearningStateProvider({ children }: { children: ReactNode }) {
  const [completedChapters, setCompletedChapters] = useState<Set<string>>(
    () => new Set(),
  );
  const [bookmarkedChapters, setBookmarkedChapters] = useState<Set<string>>(
    () => new Set(),
  );
  const [recentChapters, setRecentChapters] = useState<string[]>([]);
  const [theme, setTheme] = useState<Theme>("light");
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setCompletedChapters(readChapterSet(COMPLETED_CHAPTERS_KEY, "lesson progress"));
    setBookmarkedChapters(readChapterSet(BOOKMARKED_CHAPTERS_KEY, "bookmarks"));
    setRecentChapters(readRecentChapters());
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
    } catch (error) {
      console.error("Could not read the saved color theme.", error);
    }
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (!hasLoaded) {
      return;
    }

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error("Could not save the color theme.", error);
    }
  }, [hasLoaded, theme]);

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }

    try {
      localStorage.setItem(
        COMPLETED_CHAPTERS_KEY,
        JSON.stringify([...completedChapters]),
      );
    } catch (error) {
      console.error("Could not save lesson progress.", error);
    }
  }, [completedChapters, hasLoaded]);

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }

    try {
      localStorage.setItem(
        BOOKMARKED_CHAPTERS_KEY,
        JSON.stringify([...bookmarkedChapters]),
      );
    } catch (error) {
      console.error("Could not save lesson bookmarks.", error);
    }
  }, [bookmarkedChapters, hasLoaded]);

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }

    try {
      localStorage.setItem(RECENT_CHAPTERS_KEY, JSON.stringify(recentChapters));
    } catch (error) {
      console.error("Could not save recently viewed lessons.", error);
    }
  }, [hasLoaded, recentChapters]);

  const recordRecentChapter = useCallback((chapterPath: string) => {
    setRecentChapters((current) => [
      chapterPath,
      ...current.filter((path) => path !== chapterPath),
    ].slice(0, RECENT_CHAPTER_LIMIT));
  }, []);

  const clearRecentChapters = useCallback(() => {
    setRecentChapters([]);
  }, []);

  const toggleChapterComplete = useCallback((chapterSlug: string) => {
    setCompletedChapters((current) => {
      const next = new Set(current);
      if (next.has(chapterSlug)) {
        next.delete(chapterSlug);
      } else {
        next.add(chapterSlug);
      }
      return next;
    });
  }, []);

  const toggleChapterBookmark = useCallback((chapterSlug: string) => {
    setBookmarkedChapters((current) => {
      const next = new Set(current);
      if (next.has(chapterSlug)) {
        next.delete(chapterSlug);
      } else {
        next.add(chapterSlug);
      }
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(
    () => ({
      bookmarkedChapters,
      completedChapters,
      hasLoaded,
      recentChapters,
      theme,
      recordRecentChapter,
      clearRecentChapters,
      toggleChapterBookmark,
      toggleChapterComplete,
      toggleTheme,
    }),
    [
      bookmarkedChapters,
      completedChapters,
      hasLoaded,
      recentChapters,
      theme,
      recordRecentChapter,
      clearRecentChapters,
      toggleChapterBookmark,
      toggleChapterComplete,
      toggleTheme,
    ],
  );

  return (
    <LearningStateContext.Provider value={value}>
      {children}
    </LearningStateContext.Provider>
  );
}

export function useLearningState() {
  const context = useContext(LearningStateContext);
  if (!context) {
    throw new Error("useLearningState must be used within LearningStateProvider.");
  }
  return context;
}
