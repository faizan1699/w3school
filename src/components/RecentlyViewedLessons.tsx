"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock3, Copy, Search, Trash2, X } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

export default function RecentlyViewedLessons() {
  const { clearRecentChapters, hasLoaded, recentChapters } = useLearningState();
  const [showAll, setShowAll] = useState(false);
  const [copiedLinks, setCopiedLinks] = useState(false);
  const [languageFilter, setLanguageFilter] = useState("all");
  const [query, setQuery] = useState("");

  if (!hasLoaded || recentChapters.length === 0) {
    return null;
  }

  const lessons = recentChapters.flatMap((chapterPath) => {
    const [languageSlug, chapterSlug] = chapterPath.split("/");
    const language = AVAILABLE_LANGUAGES.find(
      (item) => item.slug === languageSlug,
    );
    const chapter = TUTORIALS_BY_LANGUAGE[languageSlug]?.find(
      (item) => item.slug === chapterSlug,
    );

    return language && chapter
      ? [{ chapter, href: `/tutorials/${chapterPath}`, language }]
      : [];
  });

  if (lessons.length === 0) {
    return null;
  }

  const languageFilters = Array.from(
    new Map(
      lessons.map((lesson) => [lesson.language.slug, lesson.language]),
    ).values(),
  ).sort((left, right) => left.name.localeCompare(right.name));
  const activeLanguageFilter = languageFilters.some(
    (language) => language.slug === languageFilter,
  )
    ? languageFilter
    : "all";
  const normalizedQuery = query.trim().toLowerCase();
  const hasActiveFilters =
    activeLanguageFilter !== "all" || normalizedQuery.length > 0;
  const filteredLessons = lessons.filter((lesson) => {
    const matchesLanguage =
      activeLanguageFilter === "all" ||
      lesson.language.slug === activeLanguageFilter;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [lesson.chapter.title, lesson.chapter.summary, lesson.language.name]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    return matchesLanguage && matchesQuery;
  });
  const visibleLessons = showAll
    ? filteredLessons
    : filteredLessons.slice(0, 6);

  async function handleCopyLinks() {
    const text = filteredLessons
      .map(
        ({ chapter, href, language }) =>
          chapter.title +
          " (" +
          language.name +
          ") - " +
          window.location.origin +
          href,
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

  function handleClearHistory() {
    if (!window.confirm("Clear your recently viewed lesson history?")) {
      return;
    }
    clearRecentChapters();
  }

  return (
    <section
      aria-labelledby="recent-lessons-heading"
      className="mx-auto max-w-7xl px-4 pt-10"
    >
      <div className="rounded-3xl border border-white/70 bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/60 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-600/25">
            <Clock3 aria-hidden="true" className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
              Pick up where you left off
            </p>
            <h2
              id="recent-lessons-heading"
              className="mt-1 text-xl font-black text-slate-900"
            >
              Recently viewed lessons
            </h2>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyLinks()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <Copy aria-hidden="true" className="h-4 w-4" />
            {copiedLinks ? "Links copied" : "Copy links"}
          </button>
          <button
            type="button"
            onClick={handleClearHistory}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <Trash2 aria-hidden="true" className="h-4 w-4" />
            Clear history
          </button>
        </div>

        {lessons.length > 1 ? (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              />
              <label className="sr-only" htmlFor="recent-lessons-search">
                Search recently viewed lessons
              </label>
              <input
                id="recent-lessons-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search recent lessons..."
                className="w-full rounded-xl border border-emerald-200 bg-white py-2 pl-8 pr-8 text-xs font-semibold text-slate-700 shadow-sm placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear recent lessons search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X aria-hidden="true" className="h-3 w-3" />
                </button>
              ) : null}
            </div>
            {languageFilters.length > 1 ? (
              <>
                <label
                  htmlFor="recent-lessons-language-filter"
                  className="text-xs font-bold uppercase tracking-wide text-slate-500"
                >
                  Filter by language
                </label>
                <select
                  id="recent-lessons-language-filter"
                  value={activeLanguageFilter}
                  onChange={(event) => {
                    setLanguageFilter(event.target.value);
                    setShowAll(false);
                  }}
                  className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                >
                  <option value="all">All languages ({lessons.length})</option>
                  {languageFilters.map((language) => (
                    <option key={language.slug} value={language.slug}>
                      {language.name} (
                      {
                        lessons.filter(
                          (lesson) => lesson.language.slug === language.slug,
                        ).length
                      }
                      )
                    </option>
                  ))}
                </select>
              </>
            ) : null}
            {hasActiveFilters ? (
              <>
                <span className="text-xs font-semibold text-slate-500">
                  Showing {filteredLessons.length} of {lessons.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLanguageFilter("all");
                    setQuery("");
                    setShowAll(false);
                  }}
                  className="rounded-xl px-2.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-50"
                >
                  Clear filters
                </button>
              </>
            ) : null}
          </div>
        ) : null}

        {filteredLessons.length > 0 ? (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleLessons.map(({ chapter, href, language }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-center gap-3 rounded-3xl border border-white/70 bg-[#fbfcfe] p-4 transition hover:border-emerald-300 hover:bg-emerald-50/50"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-lg"
                    style={{ backgroundColor: `${language.color}25` }}
                  >
                    {language.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-slate-900">
                      {chapter.title}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500">
                      {language.name}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700"
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 rounded-2xl border border-dashed border-emerald-200 bg-white/70 px-4 py-6 text-center text-sm text-slate-600">
            No recent lessons match your search. Try another keyword or clear
            the filters.
          </p>
        )}
        {filteredLessons.length > 6 ? (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-50"
            >
              {showAll
                ? "Show fewer lessons"
                : "Show all " + filteredLessons.length + " lessons"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// claymorphism: applied to src\components\RecentlyViewedLessons.tsx
