"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Copy, Printer, Search, Shuffle, X } from "lucide-react";

interface ExercisePath {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  color: string;
  icon: string;
  level?: string;
  category?: string;
  categoryLabel?: string;
  defaultChapter: string;
  chapterCount: number;
}

export default function ExerciseCatalog({ languages }: { languages: ExercisePath[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("all");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"name" | "level" | "lessons">("name");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [copiedAllLinks, setCopiedAllLinks] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();
  const levels = Array.from(
    new Set(languages.map((language) => language.level).filter(Boolean)),
  ) as string[];
  const categories = useMemo(() => {
    const options = new Map<string, string>();
    for (const language of languages) {
      if (language.category) {
        options.set(
          language.category,
          language.categoryLabel ?? language.category,
        );
      }
    }
    return [...options.entries()].sort((left, right) =>
      left[1].localeCompare(right[1]),
    );
  }, [languages]);
  const filtered = useMemo(
    () =>
      languages.filter((language) => {
        const matchesQuery =
          !normalizedQuery ||
          [language.name, language.tagline, language.slug]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);
        const matchesLevel = level === "all" || language.level === level;
        const matchesCategory =
          category === "all" || language.category === category;
        return matchesQuery && matchesLevel && matchesCategory;
      }),
    [category, level, languages, normalizedQuery],
  );
  const sorted = useMemo(
    () =>
      [...filtered].sort((left, right) => {
        if (sortBy === "lessons") {
          return (
            right.chapterCount - left.chapterCount ||
            left.name.localeCompare(right.name)
          );
        }
        if (sortBy === "level") {
          return (
            (left.level ?? "").localeCompare(right.level ?? "") ||
            left.name.localeCompare(right.name)
          );
        }
        return left.name.localeCompare(right.name);
      }),
    [filtered, sortBy],
  );
  const hasFilters =
    normalizedQuery.length > 0 || level !== "all" || category !== "all";

  function openRandomQuiz() {
    const candidates = sorted.length > 0 ? sorted : languages;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (pick) {
      window.location.assign("/quizzes/" + pick.slug);
    }
  }

  async function copyQuizLink(slug: string) {
    try {
      await navigator.clipboard.writeText(
        window.location.origin + "/quizzes/" + slug,
      );
      setCopiedSlug(slug);
      window.setTimeout(
        () => setCopiedSlug((current) => (current === slug ? null : current)),
        2000,
      );
    } catch {
      setCopiedSlug(null);
    }
  }

  async function copyFilteredQuizLinks() {
    if (sorted.length === 0) {
      return;
    }
    const text = sorted
      .map(
        (language) =>
          language.name +
          " - " +
          window.location.origin +
          "/quizzes/" +
          language.slug,
      )
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllLinks(true);
      window.setTimeout(() => setCopiedAllLinks(false), 2000);
    } catch {
      setCopiedAllLinks(false);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search quizzes</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search quizzes by language or topic..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </label>
        <label className="text-xs font-bold text-slate-600">
          <span className="sr-only">Filter by level</span>
          <select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          >
            <option value="all">All levels</option>
            {levels.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-slate-600">
          <span className="sr-only">Filter by category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          >
            <option value="all">All categories</option>
            {categories.map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
        <label className="text-xs font-bold text-slate-600">
          <span className="sr-only">Sort quizzes</span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as "name" | "level" | "lessons")}
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          >
            <option value="name">Name A-Z</option>
            <option value="level">Level</option>
            <option value="lessons">Most lessons</option>
          </select>
        </label>
        <button
          type="button"
          onClick={openRandomQuiz}
          disabled={sorted.length === 0}
          className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Shuffle aria-hidden="true" className="h-3.5 w-3.5" />
          Random quiz
        </button>
        <button
          type="button"
          onClick={() => void copyFilteredQuizLinks()}
          disabled={sorted.length === 0}
          className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          {copiedAllLinks ? "Links copied" : "Copy result links"}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          disabled={sorted.length === 0}
          title="Print or save the filtered quiz catalog"
          className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Printer aria-hidden="true" className="h-3.5 w-3.5" />
          Print results
        </button>
        {hasFilters ? (
          <button
            type="button"
            onClick={() => { setQuery(""); setLevel("all"); setCategory("all"); }}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
            Clear
          </button>
        ) : null}
      </div>
      <p className="mt-4 text-xs font-semibold text-slate-500" aria-live="polite">
        Showing {sorted.length} of {languages.length} quizzes
      </p>

      {sorted.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
          <p className="font-bold text-slate-800">No quizzes match.</p>
          <p className="mt-1 text-sm text-slate-600">Try another keyword or clear the category and level filters.</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((language) => (
            <article
              key={language.id}
              className="group flex flex-col rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl" style={{ backgroundColor: language.color + "18" }} aria-hidden="true">
                  {language.icon}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Quiz available
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{language.name}</h3>
              <p className="mt-1 min-h-10 text-sm leading-5 text-slate-600">{language.tagline}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500">
                <BookOpen className="h-4 w-4" />
                {language.chapterCount} tutorial lessons
              </p>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <Link href={"/quizzes/" + language.slug} className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 shadow-lg shadow-slate-900/20 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#04AA6D]">
                  Take quiz
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => void copyQuizLink(language.slug)}
                  aria-label={"Copy " + language.name + " quiz link"}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                  <Copy className="h-4 w-4" />
                  {copiedSlug === language.slug ? "Copied" : "Copy link"}
                </button>
                <Link href={"/tutorials/" + language.slug + "/" + language.defaultChapter} aria-label={"Review " + language.name + " lessons"} className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700">
                  <BookOpen className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
