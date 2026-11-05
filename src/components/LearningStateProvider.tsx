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

interface LearningState {
  bookmarkedChapters: Set<string>;
  completedChapters: Set<string>;
  hasLoaded: boolean;
  toggleChapterComplete: (chapterSlug: string) => void;
  toggleChapterBookmark: (chapterSlug: string) => void;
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

export function LearningStateProvider({ children }: { children: ReactNode }) {
  const [completedChapters, setCompletedChapters] = useState<Set<string>>(
    () => new Set(),
  );
  const [bookmarkedChapters, setBookmarkedChapters] = useState<Set<string>>(
    () => new Set(),
  );
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setCompletedChapters(readChapterSet(COMPLETED_CHAPTERS_KEY, "lesson progress"));
    setBookmarkedChapters(readChapterSet(BOOKMARKED_CHAPTERS_KEY, "bookmarks"));
    setHasLoaded(true);
  }, []);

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

  const value = useMemo(
    () => ({
      bookmarkedChapters,
      completedChapters,
      hasLoaded,
      toggleChapterBookmark,
      toggleChapterComplete,
    }),
    [
      bookmarkedChapters,
      completedChapters,
      hasLoaded,
      toggleChapterBookmark,
      toggleChapterComplete,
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
