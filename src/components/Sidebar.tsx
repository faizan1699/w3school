"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Chapter } from "@/types/tutorial";
import { Bookmark, CheckCircle2, ChevronRight } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";

interface SidebarProps {
  languageSlug: string;
  chapters: Chapter[];
}

export default function Sidebar({ languageSlug, chapters }: SidebarProps) {
  const pathname = usePathname();
  const { bookmarkedChapters, completedChapters } = useLearningState();
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const visibleChapters = useMemo(
    () =>
      showSavedOnly
        ? chapters.filter((chapter) => bookmarkedChapters.has(chapter.slug))
        : chapters,
    [bookmarkedChapters, chapters, showSavedOnly],
  );

  // Group chapters by section
  const sections = useMemo(
    () =>
      visibleChapters.reduce((acc, chap) => {
        if (!acc[chap.section]) {
          acc[chap.section] = [];
        }
        acc[chap.section].push(chap);
        return acc;
      }, {} as Record<string, Chapter[]>),
    [visibleChapters],
  );

  return (
    <aside className="w-64 bg-white/70 backdrop-blur-xl border-r border-white/60 min-h-[calc(100vh-88px)] flex-shrink-0 p-4 overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900 capitalize tracking-tight flex items-center space-x-2">
          <span>{languageSlug} Tutorial</span>
        </h2>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#04AA6D]" />
            {chapters.length} Interactive Lessons
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Bookmark className="h-3.5 w-3.5 text-amber-600" />
            {bookmarkedChapters.size} saved
          </span>
        </div>
        <button
          type="button"
          aria-pressed={showSavedOnly}
          onClick={() => setShowSavedOnly((current) => !current)}
          className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
            showSavedOnly
              ? "border-amber-300 bg-amber-50 text-amber-800"
              : "border-white/70 bg-white/70 text-slate-600 hover:border-amber-300 hover:text-amber-700"
          }`}
        >
          <Bookmark
            aria-hidden="true"
            className={`h-3.5 w-3.5 ${showSavedOnly ? "fill-current" : ""}`}
          />
          {showSavedOnly ? "Showing saved lessons" : "Show saved only"}
        </button>
      </div>

      <div className="space-y-6">
        {showSavedOnly && visibleChapters.length === 0 && (
          <p className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
            No saved lessons in this tutorial yet. Open a lesson and choose
            Save lesson to add it here.
          </p>
        )}
        {Object.entries(sections).map(([sectionTitle, sectionChapters]) => (
          <div key={sectionTitle}>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              {sectionTitle}
            </div>
            <ul className="space-y-0.5">
              {sectionChapters.map((chap) => {
                const targetUrl = `/tutorials/${languageSlug}/${chap.slug}`;
                const isActive = pathname === targetUrl;

                return (
                  <li key={chap.id}>
                    <Link
                      href={targetUrl}
                      className={`block px-3 py-1.5 text-sm rounded font-medium transition ${
                        isActive
                          ? "bg-[#04AA6D] text-white shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]"
                          : "text-gray-700 hover:bg-[#E7E9EB] hover:text-black"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate">{chap.title}</span>
                        <span className="flex shrink-0 items-center gap-1">
                          {bookmarkedChapters.has(chap.slug) && (
                            <Bookmark
                              aria-label="Saved lesson"
                              className="h-3.5 w-3.5 fill-current text-amber-500"
                            />
                          )}
                          {completedChapters.has(chap.slug) ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                          ) : (
                            isActive && <ChevronRight className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}

// claymorphism: applied to src\components\Sidebar.tsx
