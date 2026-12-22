"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Clock3, Copy, Trash2 } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

export default function RecentlyViewedLessons() {
  const { clearRecentChapters, hasLoaded, recentChapters } = useLearningState();
  const [showAll, setShowAll] = useState(false);
  const [copiedLinks, setCopiedLinks] = useState(false);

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

  const visibleLessons = showAll ? lessons : lessons.slice(0, 6);

  async function handleCopyLinks() {
    const text = lessons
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
        {lessons.length > 6 ? (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-50"
            >
              {showAll ? "Show fewer lessons" : "Show all " + lessons.length + " lessons"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// claymorphism: applied to src\components\RecentlyViewedLessons.tsx
