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
const COMPLETION_HISTORY_KEY = "w3school.completion-history";
const BOOKMARKED_CHAPTERS_KEY = "w3school.bookmarked-chapters";
const RECENT_CHAPTERS_KEY = "w3school.recent-chapters";
const THEME_KEY = "w3school.theme";
const FONT_SIZE_KEY = "w3school.font-size";
const WEEKLY_GOAL_KEY = "w3school.weekly-lesson-goal";
const RECENT_CHAPTER_LIMIT = 5;
const DEFAULT_WEEKLY_GOAL = 3;
const MAX_WEEKLY_GOAL = 20;
const SYSTEM_DARK_QUERY = "(prefers-color-scheme: dark)";

type Theme = "light" | "dark";

type FontSize = "small" | "medium" | "large";

const FONT_SIZES: FontSize[] = ["small", "medium", "large"];

type ThemePreference = Theme | "system";

interface CompletionRecord {
  chapterPath: string;
  completedAt: string;
}

interface LearningState {
  bookmarkedChapters: Set<string>;
  completedChapters: Set<string>;
  completionHistory: CompletionRecord[];
  fontSize: FontSize;
  hasLoaded: boolean;
  learningStreak: number;
  recentChapters: string[];
  theme: Theme;
  weeklyGoal: number;
  recordRecentChapter: (chapterPath: string) => void;
  clearRecentChapters: () => void;
  cycleFontSize: () => void;
  resetFontSize: () => void;
  setWeeklyGoal: (goal: number) => void;
  toggleChapterComplete: (chapterSlug: string, chapterPath: string) => void;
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

function readCompletionHistory(): CompletionRecord[] {
  try {
    const storedValue = localStorage.getItem(COMPLETION_HISTORY_KEY);
    if (!storedValue) {
      return [];
    }

    const parsed: unknown = JSON.parse(storedValue);
    if (
      !Array.isArray(parsed) ||
      !parsed.every(
        (item) =>
          typeof item === "object" &&
          item !== null &&
          "chapterPath" in item &&
          typeof item.chapterPath === "string" &&
          "completedAt" in item &&
          typeof item.completedAt === "string" &&
          !Number.isNaN(Date.parse(item.completedAt)),
      )
    ) {
      throw new Error("Stored lesson completion history is invalid.");
    }

    return parsed;
  } catch (error) {
    console.error("Could not read lesson completion history.", error);
    return [];
  }
}

function readWeeklyGoal(): number {
  try {
    const storedValue = localStorage.getItem(WEEKLY_GOAL_KEY);
    if (storedValue === null) {
      return DEFAULT_WEEKLY_GOAL;
    }

    const parsed = Number(storedValue);
    if (
      !Number.isInteger(parsed) ||
      parsed < 1 ||
      parsed > MAX_WEEKLY_GOAL
    ) {
      throw new Error("Stored weekly lesson goal is out of range.");
    }

    return parsed;
  } catch (error) {
    console.error("Could not read weekly lesson goal.", error);
    return DEFAULT_WEEKLY_GOAL;
  }
}

function toLocalDayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function calculateLearningStreak(
  history: CompletionRecord[],
): number {
  const activeDays = new Set(
    history.map((record) => toLocalDayKey(new Date(record.completedAt))),
  );

  const today = new Date();
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // The streak only breaks once "today" passes with no lesson; yesterday still counts.
  if (!activeDays.has(toLocalDayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (activeDays.has(toLocalDayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function readStoredTheme(): Theme | null {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch (error) {
    console.error("Could not read the saved color theme.", error);
  }
  return null;
}

function readSystemTheme(): Theme {
  try {
    return window.matchMedia(SYSTEM_DARK_QUERY).matches ? "dark" : "light";
  } catch (error) {
    console.error("Could not read the system color theme.", error);
    return "light";
  }
}

function readFontSize(): FontSize {
  try {
    const saved = localStorage.getItem(FONT_SIZE_KEY);
    if (saved === "small" || saved === "medium" || saved === "large") {
      return saved;
    }
  } catch (error) {
    console.error("Could not read the saved text size.", error);
  }
  return "medium";
}

export function LearningStateProvider({ children }: { children: ReactNode }) {
  const [completedChapters, setCompletedChapters] = useState<Set<string>>(
    () => new Set(),
  );
  const [completionHistory, setCompletionHistory] = useState<
    CompletionRecord[]
  >([]);
  const [bookmarkedChapters, setBookmarkedChapters] = useState<Set<string>>(
    () => new Set(),
  );
  const [recentChapters, setRecentChapters] = useState<string[]>([]);
  const [theme, setTheme] = useState<Theme>("light");
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [weeklyGoal, setWeeklyGoalState] = useState(DEFAULT_WEEKLY_GOAL);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    setCompletedChapters(readChapterSet(COMPLETED_CHAPTERS_KEY, "lesson progress"));
    setCompletionHistory(readCompletionHistory());
    setBookmarkedChapters(readChapterSet(BOOKMARKED_CHAPTERS_KEY, "bookmarks"));
    setRecentChapters(readRecentChapters());
    setWeeklyGoalState(readWeeklyGoal());
    setTheme(readStoredTheme() ?? readSystemTheme());
    setFontSizeState(readFontSize());
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== THEME_KEY) {
        return;
      }
      const nextTheme = event.newValue;
      if (nextTheme === "light" || nextTheme === "dark") {
        setTheme(nextTheme);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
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
    document.documentElement.dataset.fontSize = fontSize;
    if (!hasLoaded) {
      return;
    }

    try {
      localStorage.setItem(FONT_SIZE_KEY, fontSize);
    } catch (error) {
      console.error("Could not save the text size.", error);
    }
  }, [fontSize, hasLoaded]);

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
        COMPLETION_HISTORY_KEY,
        JSON.stringify(completionHistory),
      );
    } catch (error) {
      console.error("Could not save lesson completion history.", error);
    }
  }, [completionHistory, hasLoaded]);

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

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }

    try {
      localStorage.setItem(WEEKLY_GOAL_KEY, String(weeklyGoal));
    } catch (error) {
      console.error("Could not save weekly lesson goal.", error);
    }
  }, [hasLoaded, weeklyGoal]);

  const recordRecentChapter = useCallback((chapterPath: string) => {
    setRecentChapters((current) => [
      chapterPath,
      ...current.filter((path) => path !== chapterPath),
    ].slice(0, RECENT_CHAPTER_LIMIT));
  }, []);

  const clearRecentChapters = useCallback(() => {
    setRecentChapters([]);
  }, []);

  const setWeeklyGoal = useCallback((goal: number) => {
    if (
      Number.isInteger(goal) &&
      goal >= 1 &&
      goal <= MAX_WEEKLY_GOAL
    ) {
      setWeeklyGoalState(goal);
    }
  }, []);

  const toggleChapterComplete = useCallback(
    (chapterSlug: string, chapterPath: string) => {
      if (completedChapters.has(chapterSlug)) {
        setCompletedChapters((current) => {
          const next = new Set(current);
          next.delete(chapterSlug);
          return next;
        });
        setCompletionHistory((current) =>
          current.filter((record) => record.chapterPath !== chapterPath),
        );
        return;
      }

      setCompletedChapters((current) => new Set(current).add(chapterSlug));
      setCompletionHistory((current) => [
        ...current.filter((record) => record.chapterPath !== chapterPath),
        { chapterPath, completedAt: new Date().toISOString() },
      ]);
    },
    [completedChapters],
  );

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

  const cycleFontSize = useCallback(() => {
    setFontSizeState((current) => {
      const index = FONT_SIZES.indexOf(current);
      return FONT_SIZES[(index + 1) % FONT_SIZES.length];
    });
  }, []);

  const resetFontSize = useCallback(() => {
    setFontSizeState("medium");
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (!event.ctrlKey && !event.metaKey) ||
        !event.shiftKey ||
        event.altKey ||
        event.key.toLowerCase() !== "l"
      ) {
        return;
      }

      const activeTag = (event.target as HTMLElement | null)?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") {
        return;
      }

      event.preventDefault();
      setTheme((current) => (current === "light" ? "dark" : "light"));
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const learningStreak = useMemo(
    () => calculateLearningStreak(completionHistory),
    [completionHistory],
  );

  const value = useMemo(
    () => ({
      bookmarkedChapters,
      completedChapters,
      completionHistory,
      fontSize,
      hasLoaded,
      learningStreak,
      recentChapters,
      theme,
      weeklyGoal,
      recordRecentChapter,
      clearRecentChapters,
      cycleFontSize,
      resetFontSize,
      setWeeklyGoal,
      toggleChapterBookmark,
      toggleChapterComplete,
      toggleTheme,
    }),
    [
      bookmarkedChapters,
      completedChapters,
      completionHistory,
      fontSize,
      hasLoaded,
      learningStreak,
      recentChapters,
      theme,
      weeklyGoal,
      recordRecentChapter,
      clearRecentChapters,
      cycleFontSize,
      resetFontSize,
      setWeeklyGoal,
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

// claymorphism: applied to src\components\LearningStateProvider.tsx
