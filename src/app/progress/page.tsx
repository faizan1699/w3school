"use client";

import Link from "next/link";
import { useRef, useState, useMemo } from "react";
import { ArrowRight, ArrowUpDown, CheckCircle2, Circle, Copy, Download, FileSpreadsheet, Flame, Printer, Search, Trash2, Trophy, Upload, X } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { LEARNING_CATEGORY_LABELS } from "@/data/student-resources";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import type { LearningCategory } from "@/types/tutorial";
import AchievementsSection from "@/components/AchievementsSection";
import { useLearningState } from "@/components/LearningStateProvider";
import NextLessonCard from "@/components/NextLessonCard";
import { usePageTitle } from "@/hooks/usePageTitle";
import { getAchievements } from "@/lib/achievements";
import { clearLearningProgress, exportLearningData, importLearningData } from "@/lib/learning-data";
import { getNextLesson } from "@/lib/next-lesson";

type LanguageProgressFilter = "all" | "completed" | "in-progress" | "not-started";
type LanguageProgressSort =
  | "default"
  | "name"
  | "most-progress"
  | "least-progress";

export default function ProgressPage() {
  const {
    completedChapters,
    completionHistory,
    hasLoaded,
    learningStreak,
    recentChapters,
    setWeeklyGoal,
    weeklyGoal,
  } = useLearningState();
  usePageTitle("Learning Progress");
  const today = new Date();
  const weekStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - ((today.getDay() + 6) % 7),
  );
  const nextWeekStart = new Date(
    weekStart.getFullYear(),
    weekStart.getMonth(),
    weekStart.getDate() + 7,
  );
  const weeklyCompletedCount = new Set(
    completionHistory
      .filter((record) => {
        const completedAt = new Date(record.completedAt);
        return completedAt >= weekStart && completedAt < nextWeekStart;
      })
      .map((record) => record.chapterPath),
  ).size;
  const weeklyProgress = Math.min(
    100,
    (weeklyCompletedCount / weeklyGoal) * 100,
  );
  const totalChapters = AVAILABLE_LANGUAGES.reduce(
    (total, language) =>
      total + (TUTORIALS_BY_LANGUAGE[language.slug]?.length ?? 0),
    0,
  );
  const completedCount = useMemo(
    () =>
      [...completedChapters].filter((slug) =>
        AVAILABLE_LANGUAGES.some((language) =>
          TUTORIALS_BY_LANGUAGE[language.slug]?.some(
            (chapter) => chapter.slug === slug,
          ),
        ),
      ).length,
    [completedChapters],
  );
  const overallPercent =
    totalChapters > 0
      ? Math.round((completedCount / totalChapters) * 100)
      : 0;
  const categoryBreakdown = useMemo(() => {
    const categoryOrder: LearningCategory[] = [
      "foundations",
      "web",
      "systems",
      "mobile",
      "data",
      "ai",
      "tooling",
    ];

    return categoryOrder
      .map((category) => {
        const languages = AVAILABLE_LANGUAGES.filter(
          (language) => (language.category ?? "foundations") === category,
        );
        const chapters = languages.flatMap(
          (language) => TUTORIALS_BY_LANGUAGE[language.slug] ?? [],
        );
        const completed = chapters.filter((chapter) =>
          completedChapters.has(chapter.slug),
        ).length;
        const total = chapters.length;

        return {
          category,
          label: LEARNING_CATEGORY_LABELS[category],
          languages: languages.length,
          total,
          completed,
          percent: total > 0 ? Math.round((completed / total) * 100) : 0,
        };
      })
      .filter((item) => item.total > 0);
  }, [completedChapters]);
  const achievements = getAchievements({
    completedCount,
    totalChapters,
    learningStreak,
    weeklyCompletedCount,
    weeklyGoal,
  });
  const nextLesson = getNextLesson(completedChapters, recentChapters);
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - (6 - index),
    );
    const nextDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate() + 1,
    );
    const count = new Set(
      completionHistory
        .filter((record) => {
          const completedAt = new Date(record.completedAt);
          return completedAt >= date && completedAt < nextDate;
        })
        .map((record) => record.chapterPath),
    ).size;
    return {
      key: date.toLocaleDateString("en-CA"),
      label: date.toLocaleDateString(undefined, { weekday: "short" }),
      count,
    };
  });
  const maxDailyCount = Math.max(
    1,
    ...weeklyActivity.map((day) => day.count),
  );
  const bestDay = weeklyActivity.reduce<{
    key: string;
    label: string;
    count: number;
  } | null>(
    (best, day) => (!best || day.count > best.count ? day : best),
    null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dataMessage, setDataMessage] = useState<string | null>(null);
  const [copiedWeekly, setCopiedWeekly] = useState(false);
  const [languageQuery, setLanguageQuery] = useState("");
  const [languageStatus, setLanguageStatus] =
    useState<LanguageProgressFilter>("all");
  const [languageSort, setLanguageSort] =
    useState<LanguageProgressSort>("default");

  const languageCards = useMemo(
    () =>
      AVAILABLE_LANGUAGES.map((language) => {
        const chapters = TUTORIALS_BY_LANGUAGE[language.slug] ?? [];
        const completed = chapters.filter((chapter) =>
          completedChapters.has(chapter.slug),
        ).length;
        const status: Exclude<LanguageProgressFilter, "all"> =
          chapters.length > 0 && completed === chapters.length
            ? "completed"
            : completed > 0
              ? "in-progress"
              : "not-started";

        return { language, chapters, completed, status };
      }),
    [completedChapters],
  );
  const languageFilterCounts = useMemo(
    () => ({
      all: languageCards.length,
      completed: languageCards.filter((item) => item.status === "completed")
        .length,
      "in-progress": languageCards.filter(
        (item) => item.status === "in-progress",
      ).length,
      "not-started": languageCards.filter(
        (item) => item.status === "not-started",
      ).length,
    }),
    [languageCards],
  );
  const normalizedLanguageQuery = languageQuery.trim().toLowerCase();
  const filteredLanguageCards = languageCards.filter(({ language, status }) => {
    const matchesStatus =
      languageStatus === "all" || status === languageStatus;
    const matchesQuery =
      !normalizedLanguageQuery ||
      [language.name, language.slug, language.category ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(normalizedLanguageQuery);
    return matchesStatus && matchesQuery;
  });
  const sortedLanguageCards = [...filteredLanguageCards].sort(
    (left, right) => {
      if (languageSort === "default") {
        return 0;
      }
      if (languageSort === "name") {
        return left.language.name.localeCompare(right.language.name);
      }
      const leftPercent =
        left.chapters.length > 0
          ? left.completed / left.chapters.length
          : 0;
      const rightPercent =
        right.chapters.length > 0
          ? right.completed / right.chapters.length
          : 0;
      const byPercent =
        languageSort === "most-progress"
          ? rightPercent - leftPercent
          : leftPercent - rightPercent;
      if (byPercent !== 0) {
        return byPercent;
      }
      const byCompleted =
        languageSort === "most-progress"
          ? right.completed - left.completed
          : left.completed - right.completed;
      return (
        byCompleted || left.language.name.localeCompare(right.language.name)
      );
    },
  );
  const hasLanguageFilters =
    normalizedLanguageQuery.length > 0 ||
    languageStatus !== "all" ||
    languageSort !== "default";
  const languageSortOptions: {
    value: LanguageProgressSort;
    label: string;
  }[] = [
    { value: "default", label: "Default order" },
    { value: "name", label: "Name A-Z" },
    { value: "most-progress", label: "Most progress" },
    { value: "least-progress", label: "Least progress" },
  ];
  const languageFilterOptions: {
    value: LanguageProgressFilter;
    label: string;
    count: number;
  }[] = [
    { value: "all", label: "All", count: languageFilterCounts.all },
    {
      value: "completed",
      label: "Completed",
      count: languageFilterCounts.completed,
    },
    {
      value: "in-progress",
      label: "In progress",
      count: languageFilterCounts["in-progress"],
    },
    {
      value: "not-started",
      label: "Not started",
      count: languageFilterCounts["not-started"],
    },
  ];

  const handleExport = () => {
    const backup = exportLearningData();
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `w3school-learning-backup-${backup.exportedAt.slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setDataMessage("Backup downloaded. Keep it safe to restore later.");
  };

  const handleExportCsv = () => {
    const chapterLookup = new Map<
      string,
      { language: string; title: string; section: string }
    >();
    for (const language of AVAILABLE_LANGUAGES) {
      for (const chapter of TUTORIALS_BY_LANGUAGE[language.slug] ?? []) {
        chapterLookup.set(chapter.slug, {
          language: language.name,
          title: chapter.title,
          section: chapter.section,
        });
      }
    }

    const escapeCsv = (value: string) => `"${value.replaceAll('"', '""')}"`;
    const rows = [["Language", "Lesson", "Section", "Completed at"]];
    const sortedHistory = [...completionHistory].sort(
      (left, right) =>
        Date.parse(left.completedAt) - Date.parse(right.completedAt),
    );

    for (const record of sortedHistory) {
      const slug = record.chapterPath.split("/").filter(Boolean).pop() ?? "";
      const chapter = chapterLookup.get(slug);
      rows.push([
        chapter?.language ?? "Unknown",
        chapter?.title ?? slug,
        chapter?.section ?? "",
        new Date(record.completedAt).toISOString(),
      ]);
    }

    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n");
    const blob = new Blob([`\uFEFF${csv}`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `w3school-progress-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
    setDataMessage(
      sortedHistory.length > 0
        ? `CSV exported with ${sortedHistory.length} completed lesson${
            sortedHistory.length === 1 ? "" : "s"
          }.`
        : "CSV exported. Complete a lesson to add rows.",
    );
  };

  const handleCopySummary = async () => {
    const summary =
      "W3Schools progress: " +
      completedCount +
      " of " +
      totalChapters +
      " lessons completed, " +
      learningStreak +
      "-day learning streak, weekly goal " +
      weeklyCompletedCount +
      "/" +
      weeklyGoal +
      ".";
    try {
      await navigator.clipboard.writeText(summary);
      setDataMessage("Progress summary copied to your clipboard.");
    } catch {
      setDataMessage("Progress summary could not be copied from this browser.");
    }
  };

  const handleCopyCompleted = async () => {
    const chapterLookup = new Map<
      string,
      { language: string; title: string }
    >();
    for (const language of AVAILABLE_LANGUAGES) {
      for (const chapter of TUTORIALS_BY_LANGUAGE[language.slug] ?? []) {
        chapterLookup.set(chapter.slug, {
          language: language.name,
          title: chapter.title,
        });
      }
    }
    const lines = [...completedChapters]
      .map((slug) => {
        const chapter = chapterLookup.get(slug);
        return chapter ? chapter.language + " - " + chapter.title : null;
      })
      .filter((line): line is string => Boolean(line))
      .sort((left, right) => left.localeCompare(right));
    if (lines.length === 0) {
      setDataMessage("Complete a lesson to copy your completed lesson list.");
      return;
    }
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setDataMessage("Completed lessons copied to your clipboard.");
    } catch {
      setDataMessage("Completed lessons could not be copied from this browser.");
    }
  };

  const handleCopyWeekly = async () => {
    if (!hasLoaded) {
      return;
    }
    const summary =
      "W3Schools weekly goal: " +
      weeklyCompletedCount +
      " of " +
      weeklyGoal +
      " lessons completed (" +
      Math.round(weeklyProgress) +
      "%)" +
      (weeklyCompletedCount >= weeklyGoal
        ? ", goal reached."
        : ", " + (weeklyGoal - weeklyCompletedCount) + " to go.");
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedWeekly(true);
      window.setTimeout(() => setCopiedWeekly(false), 2000);
    } catch {
      setCopiedWeekly(false);
    }
  };

  const handleImport = async (file: File) => {
    try {
      const count = importLearningData(await file.text());
      window.location.reload();
      setDataMessage(`Restored ${count} saved items from backup.`);
    } catch (error) {
      setDataMessage(
        error instanceof Error ? error.message : "Import failed. Try again.",
      );
    }
  };

  const handleResetProgress = () => {
    if (
      !window.confirm(
        "Reset completed lessons and recent history? Bookmarks and notes will stay.",
      )
    ) {
      return;
    }
    clearLearningProgress();
    window.location.reload();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-16">
      <header className="mb-10 rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
        <div className="flex items-center gap-3 text-emerald-300">
          <Trophy className="h-6 w-6" />
          <span className="text-sm font-bold uppercase tracking-wider">
            Your learning journey
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          Learning progress
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
          Mark lessons complete as you learn. Your progress is saved in this
          browser and stays on this device.
        </p>
        <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-4xl font-black text-emerald-300">
            {hasLoaded ? completedCount : "—"}
          </span>
          <span className="text-sm text-slate-300">
            of {totalChapters} lessons completed
            {hasLoaded && totalChapters > 0
              ? " (" + overallPercent + "% complete)"
              : ""}
          </span>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-white/15"
          role="progressbar"
          aria-label="Overall learning progress"
          aria-valuemin={0}
          aria-valuemax={totalChapters}
          aria-valuenow={hasLoaded ? completedCount : 0}
        >
          <div
            className="h-full rounded-full bg-emerald-400 transition-all"
            style={{
              width: `${totalChapters ? (completedCount / totalChapters) * 100 : 0}%`,
            }}
          />
        </div>
        {hasLoaded && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-300/30 bg-orange-400/10 px-3.5 py-1.5 text-sm font-semibold text-orange-200">
            <Flame
              aria-hidden="true"
              className={`h-4 w-4 ${learningStreak > 0 ? "text-orange-400" : "text-slate-400"}`}
            />
            <span>
              {learningStreak === 0
                ? "No streak yet — complete a lesson today"
                : `${learningStreak}-day streak${learningStreak >= 7 ? " 🔥" : ""}`}
            </span>
          </div>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void handleCopySummary()}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20"
          >
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            Copy summary
          </button>
          <button
            type="button"
            onClick={() => void handleCopyCompleted()}
            disabled={!hasLoaded || completedCount === 0}
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            Copy completed lessons
          </button>
        </div>
      </header>

      <NextLessonCard
        lesson={nextLesson}
        completedCount={completedCount}
        totalChapters={totalChapters}
      />

      <section
        aria-labelledby="weekly-goal-heading"
        className="mb-8 rounded-2xl border border-emerald-100 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              This week
            </p>
            <h2
              id="weekly-goal-heading"
              className="mt-1 text-xl font-bold text-slate-900"
            >
              Weekly lesson goal
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {hasLoaded
                ? weeklyCompletedCount >= weeklyGoal
                  ? `Weekly goal reached! ${weeklyCompletedCount} of ${weeklyGoal} lessons completed.`
                  : `${weeklyCompletedCount} of ${weeklyGoal} lessons completed (${Math.round(weeklyProgress)}%) ? ${weeklyGoal - weeklyCompletedCount} to go.`
                : "Loading your weekly progress..."}
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            Goal
            <select
              value={weeklyGoal}
              disabled={!hasLoaded}
              onChange={(event) => setWeeklyGoal(Number(event.target.value))}
              className="rounded-2xl border border-slate-200 bg-white/70 backdrop-blur bg-white px-3 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 disabled:cursor-wait disabled:opacity-60"
            >
              {Array.from({ length: 20 }, (_, index) => index + 1).map(
                (goal) => (
                  <option key={goal} value={goal}>
                    {goal} {goal === 1 ? "lesson" : "lessons"}
                  </option>
                ),
              )}
            </select>
            <span className="sr-only">per week</span>
          </label>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100"
          role="progressbar"
          aria-label="Weekly lesson goal progress"
          aria-valuemin={0}
          aria-valuemax={weeklyGoal}
          aria-valuenow={hasLoaded ? Math.min(weeklyCompletedCount, weeklyGoal) : 0}
        >
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${weeklyProgress}%` }}
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">
            Quick goals:
          </span>
          {[3, 5, 7].map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => setWeeklyGoal(goal)}
              aria-pressed={weeklyGoal === goal}
              className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                weeklyGoal === goal
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
              }`}
            >
              {goal}/week
            </button>
          ))}
          <button
            type="button"
            onClick={() => void handleCopyWeekly()}
            disabled={!hasLoaded}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            {copiedWeekly ? "Weekly summary copied" : "Copy weekly summary"}
          </button>
        </div>
        {hasLoaded && weeklyCompletedCount >= weeklyGoal && (
          <p className="mt-3 text-sm font-semibold text-emerald-700">
            Weekly goal reached. Great work!
          </p>
        )}
      </section>

      <section
        aria-labelledby="weekly-activity-heading"
        className="mb-8 rounded-3xl border border-emerald-100 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] sm:p-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Consistency
            </p>
            <h2 id="weekly-activity-heading" className="mt-1 text-lg font-bold text-slate-900">
              Last 7 days
            </h2>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            {bestDay && bestDay.count > 0
              ? `Best day: ${bestDay.label} (${bestDay.count} lesson${bestDay.count === 1 ? "" : "s"})`
              : "Lessons completed per day"}
          </p>
        </div>
        <div className="mt-5 grid grid-cols-7 gap-2">
          {weeklyActivity.map((day) => (
            <div key={day.key} className="flex flex-col items-center gap-1.5">
              <div className="flex h-24 w-full items-end rounded-xl bg-emerald-50 p-1">
                <div
                  className="w-full rounded-lg bg-emerald-500 transition-all"
                  style={{
                    height: day.count
                      ? `${Math.max(12, (day.count / maxDailyCount) * 100)}%`
                      : "4px",
                  }}
                />
              </div>
              <span className="text-[11px] font-semibold text-slate-600">{day.label}</span>
              <span className="text-[10px] tabular-nums text-slate-400">{day.count}</span>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="category-progress-heading"
        className="mb-8 rounded-3xl border border-emerald-100 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] sm:p-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Coverage
            </p>
            <h2
              id="category-progress-heading"
              className="mt-1 text-lg font-bold text-slate-900"
            >
              Progress by learning category
            </h2>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            {hasLoaded
              ? `${completedCount} of ${totalChapters} lessons completed`
              : "Loading category progress..."}
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {categoryBreakdown.map((item) => (
            <div
              key={item.category}
              className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-slate-800">{item.label}</p>
                <span className="text-xs font-semibold tabular-nums text-slate-500">
                  {hasLoaded ? item.completed : "..."} / {item.total}
                </span>
              </div>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-white ring-1 ring-slate-100"
                role="progressbar"
                aria-label={`${item.label} lesson progress`}
                aria-valuemin={0}
                aria-valuemax={item.total}
                aria-valuenow={hasLoaded ? item.completed : 0}
              >
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all"
                  style={{
                    width: `${hasLoaded ? item.percent : 0}%`,
                  }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {hasLoaded
                  ? `${item.percent}% complete across ${item.languages} language${item.languages === 1 ? "" : "s"}`
                  : "Loading category progress..."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <AchievementsSection achievements={achievements} />

      <section
        aria-labelledby="backup-heading"
        className="mb-8 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6"
      >
        <h2 id="backup-heading" className="text-lg font-bold text-slate-900">
          Backup &amp; restore
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Progress is saved in this browser only. Download a backup file to move
          your progress to another device.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            disabled={!hasLoaded}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            <Download aria-hidden="true" className="h-4 w-4" />
            Export backup
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            title="Print or save your learning summary as a PDF"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
          >
            <Printer aria-hidden="true" className="h-4 w-4" />
            Print summary
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={!hasLoaded || completionHistory.length === 0}
            title="Download completed lessons as a spreadsheet-friendly CSV file"
            className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FileSpreadsheet aria-hidden="true" className="h-4 w-4" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleResetProgress}
            disabled={!hasLoaded || (completedCount === 0 && completionHistory.length === 0)}
            className="inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" />
            Reset progress
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={!hasLoaded}
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 backdrop-blur px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 disabled:opacity-60"
          >
            <Upload aria-hidden="true" className="h-4 w-4" />
            Import backup
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                handleImport(file);
              }
              event.target.value = "";
            }}
          />
        </div>
        {dataMessage && (
          <p className="mt-3 text-sm font-medium text-slate-700" role="status">
            {dataMessage}
          </p>
        )}
      </section>

      <section
        aria-labelledby="language-progress-heading"
        className="mb-5 rounded-3xl border border-emerald-100 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] sm:p-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Language coverage
            </p>
            <h2
              id="language-progress-heading"
              className="mt-1 text-lg font-bold text-slate-900"
            >
              Progress by language
            </h2>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            {hasLoaded
              ? `Showing ${filteredLanguageCards.length} of ${languageCards.length} languages`
              : "Loading language progress..."}
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">Search languages</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={languageQuery}
              onChange={(event) => setLanguageQuery(event.target.value)}
              placeholder="Search languages by name or category"
              className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
            />
            {languageQuery ? (
              <button
                type="button"
                onClick={() => setLanguageQuery("")}
                aria-label="Clear language search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filter languages by progress status"
            >
              {languageFilterOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={languageStatus === option.value}
                  onClick={() => setLanguageStatus(option.value)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    languageStatus === option.value
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                  }`}
                >
                  {option.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      languageStatus === option.value
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              ))}
            </div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <ArrowUpDown aria-hidden="true" className="h-3.5 w-3.5" />
              <span className="sr-only">Sort languages by progress</span>
              <select
                value={languageSort}
                onChange={(event) =>
                  setLanguageSort(event.target.value as LanguageProgressSort)
                }
                aria-label="Sort language progress"
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              >
                {languageSortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {hasLanguageFilters ? (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setLanguageQuery("");
                setLanguageStatus("all");
                setLanguageSort("default");
              }}
              className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <X aria-hidden="true" className="h-3 w-3" />
              Clear filters
            </button>
          </div>
        ) : null}
      </section>

      {filteredLanguageCards.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {sortedLanguageCards.map(
            ({ language, chapters, completed: languageCompleted }) => {
              return (
                <section
                  key={language.id}
                  className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6"
                >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl">
                    {language.icon}
                  </span>
                  <div>
                    <h2 className="font-bold text-slate-900">
                      {language.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {hasLoaded ? languageCompleted : "—"} of {chapters.length}{" "}
                      lessons
                    </p>
                  </div>
                </div>
                <Link
                  href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                  aria-label={`Continue ${language.name} lessons`}
                  className="rounded-full p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                {chapters.map((chapter) => {
                  const isComplete = completedChapters.has(chapter.slug);
                  const StatusIcon = isComplete ? CheckCircle2 : Circle;

                  return (
                    <li key={chapter.id}>
                      <Link
                        href={`/tutorials/${language.slug}/${chapter.slug}`}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-700 transition hover:bg-slate-50"
                      >
                        <StatusIcon
                          className={`h-4 w-4 ${
                            isComplete ? "text-emerald-600" : "text-slate-300"
                          }`}
                        />
                        <span className="flex-1">{chapter.title}</span>
                        {isComplete && (
                          <span className="text-xs font-medium text-emerald-700">
                            Done
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
                </section>
              );
            },
          )}
        </div>
      ) : (
        <div className="rounded-3xl border border-amber-100 bg-amber-50 p-6 text-center text-sm text-amber-900">
          <p className="font-semibold">
            No languages match your progress filters.
          </p>
          <p className="mt-1 text-xs">
            Try a different search term or clear the filters to see all
            languages.
          </p>
          <button
            type="button"
            onClick={() => {
              setLanguageQuery("");
              setLanguageStatus("all");
              setLanguageSort("default");
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-2xl border border-amber-200 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:border-amber-300"
          >
            Show all languages
          </button>
        </div>
      )}
    </main>
  );
}

// claymorphism: applied to src\app\progress\page.tsx
