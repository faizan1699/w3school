"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, BookmarkX } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import { useLearningState } from "@/components/LearningStateProvider";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function BookmarksPage() {
  const { bookmarkedChapters, hasLoaded, toggleChapterBookmark } =
    useLearningState();
  usePageTitle("Saved Lessons");
  const savedLessons = AVAILABLE_LANGUAGES.flatMap((language) =>
    (TUTORIALS_BY_LANGUAGE[language.slug] ?? [])
      .filter((chapter) => bookmarkedChapters.has(chapter.slug))
      .map((chapter) => ({ chapter, language })),
  );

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

      {!hasLoaded ? (
        <p className="rounded-3xl border border-white/70 bg-white/85 ring-1 ring-slate-900/5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] backdrop-blur p-6 text-sm text-slate-600">
          Loading your saved lessons…
        </p>
      ) : savedLessons.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {savedLessons.map(({ chapter, language }) => (
            <li
              key={chapter.slug}
              className="flex items-start gap-4 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-xl">
                {language.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                  {language.name}
                </p>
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
