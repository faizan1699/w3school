"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bookmark, BookmarkX, CheckCircle2, Copy, Download, Printer, RotateCcw, Search, Trash2, X } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import { useLearningState } from "@/components/LearningStateProvider";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function BookmarksPage() {
  const { bookmarkedChapters, completedChapters, hasLoaded, toggleChapterBookmark } =
    useLearningState();
  usePageTitle("Saved Lessons");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"language" | "title">("language");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [progressFilter, setProgressFilter] = useState<
    "all" | "completed" | "incomplete"
  >("all");
  const [copiedLinks, setCopiedLinks] = useState(false);
  const [copiedTitles, setCopiedTitles] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();
  const hasFilters =
    normalizedQuery.length > 0 ||
    languageFilter !== "all" ||
    progressFilter !== "all" ||
    sortBy !== "language";
  const savedLessons = AVAILABLE_LANGUAGES.flatMap((language) =>
    (TUTORIALS_BY_LANGUAGE[language.slug] ?? [])
      .filter((chapter) => bookmarkedChapters.has(chapter.slug))
      .map((chapter) => ({ chapter, language })),
  );
  const savedLanguageOptions = Array.from(
    new Map(savedLessons.map(({ language }) => [language.slug, language])).values(),
  ).sort((left, right) => left.name.localeCompare(right.name));
  const completedSavedCount = savedLessons.filter(({ chapter }) =>
    completedChapters.has(chapter.slug),
  ).length;
  const visibleLessons = savedLessons.filter(({ chapter, language }) => {
    const matchesLanguage =
      languageFilter === "all" || language.slug === languageFilter;
    const isCompleted = completedChapters.has(chapter.slug);
    const matchesProgress =
      progressFilter === "all" ||
      (progressFilter === "completed" ? isCompleted : !isCompleted);
    const matchesQuery =
      !normalizedQuery ||
      [language.name, chapter.title, chapter.summary, chapter.section]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    return matchesLanguage && matchesProgress && matchesQuery;
  });

  const orderedLessons = [...visibleLessons].sort((left, right) =>
    sortBy === "title"
      ? left.chapter.title.localeCompare(right.chapter.title)
      : left.language.name.localeCompare(right.language.name) ||
        left.chapter.title.localeCompare(right.chapter.title),
  );

  async function handleCopyLinks() {
    if (orderedLessons.length === 0) {
      return;
    }
    const text = orderedLessons
      .map(
        ({ chapter, language }) =>
          chapter.title +
          " (" +
          language.name +
          ") - " +
          window.location.origin +
          "/tutorials/" +
          language.slug +
          "/" +
          chapter.slug,
      )
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedLinks(true);
      window.setTimeout(() => setCopiedLinks(false), 2000);
    } catch {
      setCopiedLinks(false);
    }
  }

  async function handleCopyTitles() {
    if (orderedLessons.length === 0) {
      return;
    }
    const text = orderedLessons
      .map(({ chapter, language }) => chapter.title + " (" + language.name + ")")
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTitles(true);
      window.setTimeout(() => setCopiedTitles(false), 2000);
    } catch {
      setCopiedTitles(false);
    }
  }

  async function handleCopyMarkdown() {
    if (orderedLessons.length === 0) {
      return;
    }
    const text = orderedLessons
      .map(
        ({ chapter, language }) =>
          "- [" +
          chapter.title +
          "](" +
          window.location.origin +
          "/tutorials/" +
          language.slug +
          "/" +
          chapter.slug +
          ")",
      )
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMarkdown(true);
      window.setTimeout(() => setCopiedMarkdown(false), 2000);
    } catch {
      setCopiedMarkdown(false);
    }
  }

  async function handleCopySummary() {
    if (savedLessons.length === 0) {
      return;
    }
    const languageCount = new Set(
      savedLessons.map(({ language }) => language.slug),
    ).size;
    const summary =
      "Saved lessons: " +
      savedLessons.length +
      " across " +
      languageCount +
      " language" +
      (languageCount === 1 ? "" : "s") +
      "." +
      (visibleLessons.length !== savedLessons.length
        ? " Showing " + visibleLessons.length + " with current filters."
        : "");
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  }

  function resetFilters() {
    setQuery("");
    setLanguageFilter("all");
    setProgressFilter("all");
    setSortBy("language");
  }

  function handleClearAll() {
    if (savedLessons.length === 0) {
      return;
    }
    if (
      !window.confirm(
        "Remove all " + savedLessons.length + " saved lessons? This cannot be undone.",
      )
    ) {
      return;
    }
    for (const { chapter } of savedLessons) {
      toggleChapterBookmark(chapter.slug);
    }
  }

  function handleRemoveCompleted() {
    const completedSavedLessons = savedLessons.filter(({ chapter }) =>
      completedChapters.has(chapter.slug),
    );
    if (completedSavedLessons.length === 0) {
      return;
    }
    if (
      !window.confirm(
        "Remove " +
          completedSavedLessons.length +
          " completed saved lesson" +
          (completedSavedLessons.length === 1 ? "" : "s") +
          " from your list?",
      )
    ) {
      return;
    }
    for (const { chapter } of completedSavedLessons) {
      toggleChapterBookmark(chapter.slug);
    }
  }

  function handleExportBookmarks() {
    if (visibleLessons.length === 0) {
      return;
    }
    const escapeCsv = (value: string) => '"' + value.replaceAll('"', '""') + '"';
    const rows = [["Language", "Lesson", "Section", "URL"]];
    for (const { chapter, language } of visibleLessons) {
      rows.push([
        language.name,
        chapter.title,
        chapter.section,
        "/tutorials/" + language.slug + "/" + chapter.slug,
      ]);
    }
    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "w3school-saved-lessons-" + new Date().toISOString().slice(0, 10) + ".csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <header className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-800">
          <Bookmark className="h-4 w-4" />
          Your personal reading list
        </div>
        {hasLoaded && (
          <span className="ml-2 inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
            {savedLessons.length} saved
          </span>
        )}
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Saved lessons
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          Keep useful lessons close and pick up where you left off. Saved items
          stay in this browser.
        </p>
      </header>

      {hasLoaded && savedLessons.length > 0 ? (
        <div className="mb-6 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-sm ring-1 ring-slate-900/5 backdrop-blur">
          <label className="relative block">
            <span className="sr-only">Search saved lessons</span>
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search saved lessons by title, summary, or language..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear saved lesson search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </label>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-xs font-semibold text-slate-500" aria-live="polite">
              Showing {visibleLessons.length} of {savedLessons.length} saved lessons
            </p>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              Language
              <select
                value={languageFilter}
                onChange={(event) => setLanguageFilter(event.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="all">All languages</option>
                {savedLanguageOptions.map((language) => (
                  <option key={language.slug} value={language.slug}>{language.name}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              Progress
              <select
                value={progressFilter}
                onChange={(event) =>
                  setProgressFilter(
                    event.target.value as "all" | "completed" | "incomplete",
                  )
                }
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="all">All progress</option>
                <option value="completed">Completed ({completedSavedCount})</option>
                <option value="incomplete">
                  Not completed ({savedLessons.length - completedSavedCount})
                </option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              Sort
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as "language" | "title")}
                className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
              >
                <option value="language">Language A-Z</option>
                <option value="title">Lesson title A-Z</option>
              </select>
            </label>
            {hasFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
              >
                <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                Reset filters
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleRemoveCompleted}
              disabled={completedSavedCount === 0}
              title="Remove saved lessons you have already completed"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
              Remove completed ({completedSavedCount})
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              disabled={visibleLessons.length === 0}
              title="Print the saved lessons currently shown"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Printer aria-hidden="true" className="h-3.5 w-3.5" />
              Print list
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              disabled={savedLessons.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
              Clear all
            </button>
            <button
              type="button"
              onClick={handleExportBookmarks}
              disabled={visibleLessons.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Download aria-hidden="true" className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => void handleCopySummary()}
              disabled={savedLessons.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              {copiedSummary ? "Summary copied" : "Copy summary"}
            </button>
            <button
              type="button"
              onClick={() => void handleCopyLinks()}
              disabled={visibleLessons.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              {copiedLinks ? "Links copied" : "Copy links"}
            </button>
            <button
              type="button"
              onClick={() => void handleCopyTitles()}
              disabled={visibleLessons.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              {copiedTitles ? "Titles copied" : "Copy titles"}
            </button>
            <button
              type="button"
              onClick={() => void handleCopyMarkdown()}
              disabled={visibleLessons.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              {copiedMarkdown ? "Markdown copied" : "Copy Markdown"}
            </button>
          </div>
        </div>
      ) : null}

      {!hasLoaded ? (
        <p className="rounded-3xl border border-white/70 bg-white/85 ring-1 ring-slate-900/5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] backdrop-blur p-6 text-sm text-slate-600">
          Loading your saved lessons…
        </p>
      ) : savedLessons.length > 0 && visibleLessons.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
          <Search className="mx-auto h-7 w-7 text-slate-400" />
          <h2 className="mt-3 font-bold text-slate-900">No saved lessons match.</h2>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 text-sm font-bold text-emerald-700 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : savedLessons.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {orderedLessons.map(({ chapter, language }) => (
            <li
              key={chapter.slug}
              className="flex items-start gap-4 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-xl">
                {language.icon}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                    {language.name}
                  </p>
                  {completedChapters.has(chapter.slug) ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
                      Completed
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-1 font-bold text-slate-900">
                  {chapter.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-600">
                  {chapter.summary}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/tutorials/${language.slug}/${chapter.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    Open lesson <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleChapterBookmark(chapter.slug)}
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-red-700"
                  >
                    <BookmarkX className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">
            No saved lessons yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
            Use the “Save lesson” button on any tutorial to build your personal
            reading list.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
          >
            Explore tutorials
          </Link>
        </div>
      )}
    </main>
  );
}

// claymorphism: applied to src\app\bookmarks\page.tsx
