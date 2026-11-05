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

interface LearningState {
  completedChapters: Set<string>;
  hasLoaded: boolean;
  toggleChapterComplete: (chapterSlug: string) => void;
}

const LearningStateContext = createContext<LearningState | null>(null);

function readCompletedChapters(): Set<string> {
  try {
    const storedValue = localStorage.getItem(COMPLETED_CHAPTERS_KEY);
    if (!storedValue) {
      return new Set();
    }

    const parsed: unknown = JSON.parse(storedValue);
    if (
      !Array.isArray(parsed) ||
      !parsed.every((item): item is string => typeof item === "string")
    ) {
      throw new Error("Stored lesson progress must be an array of chapter slugs.");
    }

    return new Set(parsed);
  } catch (error) {
    console.error("Could not read saved lesson progress.", error);
    return new Set();
  }
}

export function LearningStateProvider({ children }: { children: ReactNode }) {
  const [completedChapters, setCompletedChapters] = useState<Set<string>>(
    () => new Set(),
  );
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setCompletedChapters(readCompletedChapters());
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

  const value = useMemo(
    () => ({ completedChapters, hasLoaded, toggleChapterComplete }),
    [completedChapters, hasLoaded, toggleChapterComplete],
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
