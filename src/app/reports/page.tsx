"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Copy,
  Download,
  FileSpreadsheet,
  Printer,
  RotateCcw,
  Trophy,
} from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";
import { usePageTitle } from "@/hooks/usePageTitle";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import { getLearnerId } from "@/lib/learner-id";
import type { QuizAttemptSummary } from "@/types/quiz";

function isAttemptSummary(value: unknown): value is QuizAttemptSummary {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "attemptId" in value &&
    typeof value.attemptId === "string" &&
    "language" in value &&
    typeof value.language === "string" &&
    "score" in value &&
    typeof value.score === "number" &&
    "correctCount" in value &&
    typeof value.correctCount === "number" &&
    "totalQuestions" in value &&
    typeof value.totalQuestions === "number" &&
    "passed" in value &&
    typeof value.passed === "boolean" &&
    "attemptedAt" in value &&
    typeof value.attemptedAt === "string"
  );
}

function readAttempts(value: unknown): QuizAttemptSummary[] | null {
  if (
    typeof value !== "object" ||
    value === null ||
    !("attempts" in value) ||
    !Array.isArray(value.attempts) ||
    !value.attempts.every(isAttemptSummary)
  ) {
    return null;
  }

  return value.attempts;
}

function readErrorMessage(value: unknown): string | null {
  if (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof value.error === "string"
  ) {
    return value.error;
  }
  return null;
}

export default function ReportsPage() {
  const { completedChapters, hasLoaded } = useLearningState();
  usePageTitle("Learning Reports");
  const [attempts, setAttempts] = useState<QuizAttemptSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [languageFilter, setLanguageFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "passed" | "failed">("all");
  const [dateRange, setDateRange] = useState<"all" | "7" | "30" | "90">("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "highest" | "lowest">("newest");
  const [bestOnly, setBestOnly] = useState(false);
  const [showAllAttempts, setShowAllAttempts] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedFilteredSummary, setCopiedFilteredSummary] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const hasFilters =
    languageFilter !== "all" ||
    statusFilter !== "all" ||
    dateRange !== "all" ||
    sortBy !== "newest" ||
    bestOnly;

  const totalLessons = AVAILABLE_LANGUAGES.reduce(
    (total, language) =>
      total + (TUTORIALS_BY_LANGUAGE[language.slug]?.length ?? 0),
    0,
  );
  const completedLessons = [...completedChapters].filter((slug) =>
    AVAILABLE_LANGUAGES.some((language) =>
      TUTORIALS_BY_LANGUAGE[language.slug]?.some(
        (chapter) => chapter.slug === slug,
      ),
    ),
  ).length;
  const passedLanguages = new Set(
    attempts.filter((attempt) => attempt.passed).map((attempt) => attempt.language),
  ).size;
  const bestScore = attempts.reduce(
    (best, attempt) => Math.max(best, attempt.score),
    0,
  );
  const averageScore = attempts.length
    ? Math.round(
        attempts.reduce((total, attempt) => total + attempt.score, 0) /
          attempts.length,
      )
    : 0;
  const passedAttempts = attempts.filter((attempt) => attempt.passed).length;
  const passRate = attempts.length
    ? Math.round((passedAttempts / attempts.length) * 100)
    : 0;
  const attemptLanguages = Array.from(
    new Set(attempts.map((attempt) => attempt.language)),
  ).sort();
  const dateRangeStart =
    dateRange === "all"
      ? null
      : Date.now() - Number(dateRange) * 24 * 60 * 60 * 1000;
  const filteredAttempts = attempts.filter((attempt) => {
    const matchesLanguage =
      languageFilter === "all" || attempt.language === languageFilter;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "passed" ? attempt.passed : !attempt.passed);
    const matchesDate =
      dateRangeStart === null ||
      Date.parse(attempt.attemptedAt) >= dateRangeStart;
    return matchesLanguage && matchesStatus && matchesDate;
  });

  const bestAttemptsByLanguage = new Map<string, QuizAttemptSummary>();
  for (const attempt of filteredAttempts) {
    const current = bestAttemptsByLanguage.get(attempt.language);
    if (
      !current ||
      attempt.score > current.score ||
      (attempt.score === current.score &&
        Date.parse(attempt.attemptedAt) > Date.parse(current.attemptedAt))
    ) {
      bestAttemptsByLanguage.set(attempt.language, attempt);
    }
  }
  const scopedAttempts = bestOnly
    ? Array.from(bestAttemptsByLanguage.values())
    : filteredAttempts;

  const sortedAttempts = [...scopedAttempts].sort((left, right) => {
    if (sortBy === "highest") {
      return right.score - left.score;
    }
    if (sortBy === "lowest") {
      return left.score - right.score;
    }
    const difference =
      Date.parse(right.attemptedAt) - Date.parse(left.attemptedAt);
    return sortBy === "oldest" ? -difference : difference;
  });
  const visibleAttempts = showAllAttempts
    ? sortedAttempts
    : sortedAttempts.slice(0, 10);

  useEffect(() => {
    let isCurrent = true;
    setIsLoading(true);
    setError(null);

    async function loadAttempts() {
      try {
        const learnerId = getLearnerId();
        const response = await fetch(
          `/api/reports?learnerId=${encodeURIComponent(learnerId)}`,
          { cache: "no-store" },
        );
        const payload: unknown = await response.json();

        if (!response.ok) {
          throw new Error(
            readErrorMessage(payload) ??
              "Your cloud quiz report could not be loaded.",
          );
        }

        const loadedAttempts = readAttempts(payload);
        if (!loadedAttempts) {
          throw new Error("The report service returned invalid data.");
        }
        if (isCurrent) {
          setAttempts(loadedAttempts);
        }
      } catch (loadError) {
        if (isCurrent) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Your cloud quiz report could not be loaded.",
          );
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    void loadAttempts();
    return () => {
      isCurrent = false;
    };
  }, [reloadKey]);

  async function handleCopySummary() {
    const summary =
      "W3Schools learning report: " +
      completedLessons +
      " lessons completed, " +
      passedLanguages +
      " assessments passed, best score " +
      bestScore +
      "%, average score " +
      averageScore +
      "% across " +
      attempts.length +
      " quiz attempts.";
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  }

  async function handleCopyFilteredSummary() {
    if (scopedAttempts.length === 0) {
      return;
    }
    const filteredPassed = scopedAttempts.filter(
      (attempt) => attempt.passed,
    ).length;
    const filteredBest = scopedAttempts.reduce(
      (best, attempt) => Math.max(best, attempt.score),
      0,
    );
    const filteredAverage = Math.round(
      scopedAttempts.reduce((total, attempt) => total + attempt.score, 0) /
        scopedAttempts.length,
    );
    const filteredPassRate = Math.round(
      (filteredPassed / scopedAttempts.length) * 100,
    );
    const summary =
      "Filtered W3Schools report" +
      (bestOnly ? " (best attempt per language)" : "") +
      ": " +
      scopedAttempts.length +
      " quiz attempts, " +
      filteredPassed +
      " passed, pass rate " +
      filteredPassRate +
      "%, best score " +
      filteredBest +
      "%, average score " +
      filteredAverage +
      "%.";
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedFilteredSummary(true);
      window.setTimeout(() => setCopiedFilteredSummary(false), 2000);
    } catch {
      setCopiedFilteredSummary(false);
    }
  }

  function handleExportCsv() {
    if (sortedAttempts.length === 0) {
      return;
    }
    const escapeCsv = (value: string) => '"' + value.replaceAll('"', '""') + '"';
    const rows = [["Language", "Score", "Result", "Correct", "Total", "Attempted at"]];
    for (const attempt of sortedAttempts) {
      const language = AVAILABLE_LANGUAGES.find((item) => item.slug === attempt.language);
      rows.push([
        language?.name ?? attempt.language,
        String(attempt.score),
        attempt.passed ? "Passed" : "Keep practicing",
        String(attempt.correctCount),
        String(attempt.totalQuestions),
        new Date(attempt.attemptedAt).toISOString(),
      ]);
    }
    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download =
      "w3school-quiz-reports-filtered-" +
      new Date().toISOString().slice(0, 10) +
      ".csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function handleExportJson() {
    if (sortedAttempts.length === 0) {
      return;
    }
    const attempts = sortedAttempts.map((attempt) => {
      const language = AVAILABLE_LANGUAGES.find(
        (item) => item.slug === attempt.language,
      );
      return {
        language: language?.name ?? attempt.language,
        score: attempt.score,
        passed: attempt.passed,
        correctCount: attempt.correctCount,
        totalQuestions: attempt.totalQuestions,
        attemptedAt: attempt.attemptedAt,
      };
    });
    const payload = {
      exportedAt: new Date().toISOString(),
      attempts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download =
      "w3school-quiz-reports-filtered-" +
      new Date().toISOString().slice(0, 10) +
      ".json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50">
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-4 py-10 text-white sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3 text-emerald-300">
            <ClipboardList className="h-6 w-6" />
            <span className="text-sm font-bold uppercase tracking-[0.16em]">
              Your learning snapshot
            </span>
          </div>
          <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Learning reports
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Review completed lessons and quiz results saved to your
                anonymous learning ID in the cloud.
              </p>
            </div>
            <Link
              href="/exercises"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-[#04AA6D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#059862] sm:self-auto"
            >
              Take a quiz
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"
          >
            <p className="font-bold">Cloud quiz reports are unavailable.</p>
            <p className="mt-1">{error}</p>
            <p className="mt-1">
              Your lesson progress below is still available in this browser.
            </p>
            <button
              type="button"
              onClick={() => setReloadKey((current) => current + 1)}
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-bold text-amber-900 transition hover:border-amber-400 hover:bg-amber-100"
            >
              Try loading reports again
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <article className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Lessons completed
              </span>
              <BookOpen className="h-5 w-5 text-emerald-700" />
            </div>
            <p className="mt-4 text-3xl font-black text-slate-900">
              {hasLoaded ? completedLessons : "—"}
              <span className="ml-1 text-base font-semibold text-slate-400">
                / {totalLessons}
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Tracked locally on this device
            </p>
          </article>
          <article className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Assessments passed
              </span>
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            </div>
            <p className="mt-4 text-3xl font-black text-slate-900">
              {isLoading ? "—" : passedLanguages}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Unique language quizzes passed
            </p>
          </article>
          <article className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Best quiz score
              </span>
              <Trophy className="h-5 w-5 text-amber-600" />
            </div>
            <p className="mt-4 text-3xl font-black text-slate-900">
              {isLoading || attempts.length === 0 ? "—" : `${bestScore}%`}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Across {isLoading ? "—" : attempts.length} saved attempts
            </p>
          </article>
          <article className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Average score
              </span>
              <ClipboardList className="h-5 w-5 text-sky-700" />
            </div>
            <p className="mt-4 text-3xl font-black text-slate-900">
              {isLoading || attempts.length === 0 ? "?" : averageScore + "%"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Mean score across saved attempts
            </p>
          </article>
          <article className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Pass rate
              </span>
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            </div>
            <p className="mt-4 text-3xl font-black text-slate-900">
              {isLoading || attempts.length === 0 ? "-" : passRate + "%"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {isLoading
                ? "Loading saved attempts"
                : passedAttempts + " passed of " + attempts.length + " attempts"}
            </p>
          </article>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Lesson progress
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Completed lessons by learning path
                </p>
              </div>
              <Link
                href="/progress"
                className="text-sm font-bold text-emerald-700 hover:text-emerald-800"
              >
                Full progress
              </Link>
            </div>
            <ul className="mt-5 space-y-4">
              {AVAILABLE_LANGUAGES.map((language) => {
                const chapters = TUTORIALS_BY_LANGUAGE[language.slug] ?? [];
                const completed = chapters.filter((chapter) =>
                  completedChapters.has(chapter.slug),
                ).length;
                const percent = chapters.length
                  ? Math.round((completed / chapters.length) * 100)
                  : 0;

                return (
                  <li key={language.id}>
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-center" aria-hidden="true">
                        {language.icon}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-700">
                        {language.name}
                      </span>
                      <span className="text-xs tabular-nums text-slate-500">
                        {hasLoaded ? completed : "—"} / {chapters.length}
                      </span>
                    </div>
                    <div
                      className="ml-9 mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"
                      role="progressbar"
                      aria-label={`${language.name} lesson progress`}
                      aria-valuemin={0}
                      aria-valuemax={chapters.length}
                      aria-valuenow={hasLoaded ? completed : 0}
                    >
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{
                          width: `${hasLoaded ? percent : 0}%`,
                        }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recent quiz results
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Up to 100 cloud-saved attempts
                </p>
              </div>
              <Link
                href="/certificates"
                className="text-sm font-bold text-emerald-700 hover:text-emerald-800"
              >
                Certificates
              </Link>
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={sortedAttempts.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FileSpreadsheet aria-hidden="true" className="h-3.5 w-3.5" />
                Export filtered CSV
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                disabled={sortedAttempts.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Download aria-hidden="true" className="h-3.5 w-3.5" />
                Export filtered JSON
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                disabled={scopedAttempts.length === 0}
                title="Print or save the filtered quiz reports"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Printer aria-hidden="true" className="h-3.5 w-3.5" />
                Print filtered
              </button>
              <button
                type="button"
                onClick={() => void handleCopySummary()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                {copiedSummary ? "Copied" : "Copy summary"}
              </button>
              <button
                type="button"
                onClick={() => void handleCopyFilteredSummary()}
                disabled={scopedAttempts.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                {copiedFilteredSummary ? "Filtered copied" : "Copy filtered summary"}
              </button>
            </div>

            {attempts.length > 0 ? (
              <div className="mt-4 flex flex-wrap items-end gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <label className="text-xs font-bold text-slate-600">
                  Language
                  <select
                    value={languageFilter}
                    onChange={(event) => setLanguageFilter(event.target.value)}
                    className="mt-1 block rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">All languages</option>
                    {attemptLanguages.map((slug) => (
                      <option key={slug} value={slug}>
                        {AVAILABLE_LANGUAGES.find((item) => item.slug === slug)?.name ?? slug}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-600">
                  Result
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value as "all" | "passed" | "failed")}
                    className="mt-1 block rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">All results</option>
                    <option value="passed">Passed</option>
                    <option value="failed">Keep practicing</option>
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-600">
                  Date range
                  <select
                    value={dateRange}
                    onChange={(event) =>
                      setDateRange(event.target.value as "all" | "7" | "30" | "90")
                    }
                    className="mt-1 block rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">All time</option>
                    <option value="7">Last 7 days</option>
                    <option value="30">Last 30 days</option>
                    <option value="90">Last 90 days</option>
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-600">
                  Sort
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value as "newest" | "oldest" | "highest" | "lowest")}
                    className="mt-1 block rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="highest">Highest score</option>
                    <option value="lowest">Lowest score</option>
                  </select>
                </label>
                <button
                  type="button"
                  aria-pressed={bestOnly}
                  onClick={() => setBestOnly((current) => !current)}
                  title="Show only each language's highest-scoring attempt"
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                    bestOnly
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                  }`}
                >
                  {bestOnly ? "Best per language: on" : "Best per language"}
                </button>
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={() => {
                      setLanguageFilter("all");
                      setStatusFilter("all");
                      setDateRange("all");
                      setSortBy("newest");
                      setBestOnly(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                  >
                    <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                    Reset filters
                  </button>
                ) : null}
                <span className="ml-auto text-xs font-semibold text-slate-500" aria-live="polite">
                  Showing {visibleAttempts.length} of {scopedAttempts.length} matching
                </span>
                {sortedAttempts.length > 10 ? (
                  <button
                    type="button"
                    onClick={() => setShowAllAttempts((current) => !current)}
                    aria-expanded={showAllAttempts}
                    className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                  >
                    {showAllAttempts
                      ? "Show latest 10"
                      : `Show all ${sortedAttempts.length}`}
                  </button>
                ) : null}
              </div>
            ) : null}

            {isLoading ? (
              <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                Loading quiz results...
              </p>
            ) : attempts.length > 0 && scopedAttempts.length === 0 ? (
              <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                No quiz attempts match these filters. Try another language or result.
              </p>
            ) : attempts.length > 0 ? (
              <ul className="mt-5 divide-y divide-slate-100">
                {visibleAttempts.map((attempt) => {
                  const language = AVAILABLE_LANGUAGES.find(
                    (item) => item.slug === attempt.language,
                  );
                  return (
                    <li
                      key={attempt.attemptId}
                      className="flex items-center gap-3 py-3 first:pt-0"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          attempt.passed
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {language?.icon ?? "?"}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-slate-800">
                          {language?.name ?? attempt.language}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {new Date(attempt.attemptedAt).toLocaleDateString()}
                          {" · "}
                          {attempt.passed ? "Passed" : "Keep practicing"}
                        </span>
                      </span>
                      <span
                        className={`text-sm font-bold tabular-nums ${
                          attempt.passed
                            ? "text-emerald-700"
                            : "text-slate-700"
                        }`}
                      >
                        {attempt.score}%
                      </span>
                      <Link
                        href={`/quizzes/${attempt.language}`}
                        aria-label={`Retake ${language?.name ?? attempt.language} quiz`}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-50 hover:text-emerald-700"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : error ? (
              <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                Reconnect to cloud storage to load your quiz report.
              </p>
            ) : (
              <div className="mt-6 rounded-xl bg-slate-50 p-5 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  No quiz attempts yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Complete an assessment and your results will appear here.
                </p>
                <Link
                  href="/exercises"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700"
                >
                  Find a quiz
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}

// claymorphism: applied to src\app\reports\page.tsx
