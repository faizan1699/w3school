"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Chapter } from "@/types/tutorial";
import { Bookmark, CheckCircle2, ChevronDown, ChevronRight, ListTodo, RotateCcw, Search, X } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";

interface SidebarProps {
  languageSlug: string;
  chapters: Chapter[];
}

export default function Sidebar({ languageSlug, chapters }: SidebarProps) {
  const pathname = usePathname();
  const { bookmarkedChapters, completedChapters } = useLearningState();
  const collapsedStorageKey = `w3school.sidebar-collapsed.${languageSlug}`;
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [showCompletedOnly, setShowCompletedOnly] = useState(false);
  const [showRemainingOnly, setShowRemainingOnly] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(
    new Set(),
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(collapsedStorageKey);
      if (!stored) {
        setCollapsedSections(new Set());
        return;
      }
      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed)) {
        setCollapsedSections(new Set());
        return;
      }
      const validSectionTitles = new Set(
        parsed
          .filter((item): item is string => typeof item === "string")
          .filter((title) =>
            chapters.some((chapter) => chapter.section === title),
          ),
      );
      setCollapsedSections(validSectionTitles);
    } catch (error) {
      console.error("Could not load collapsed sidebar sections.", error);
      setCollapsedSections(new Set());
    }
  }, [chapters, collapsedStorageKey]);

  function updateCollapsedSections(next: Set<string>) {
    setCollapsedSections(next);
    try {
      if (next.size === 0) {
        localStorage.removeItem(collapsedStorageKey);
      } else {
        localStorage.setItem(
          collapsedStorageKey,
          JSON.stringify(Array.from(next)),
        );
      }
    } catch (error) {
      console.error("Could not save collapsed sidebar sections.", error);
    }
  }
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasFilters =
    showSavedOnly ||
    showCompletedOnly ||
    showRemainingOnly ||
    normalizedQuery.length > 0;
  const completedInTutorial = chapters.filter((chapter) =>
    completedChapters.has(chapter.slug),
  ).length;
  const completionPercent =
    chapters.length === 0
      ? 0
      : Math.round((completedInTutorial / chapters.length) * 100);

  const visibleChapters = useMemo(
    () =>
      chapters.filter((chapter) => {
        const matchesSaved =
          !showSavedOnly || bookmarkedChapters.has(chapter.slug);
        const matchesCompleted =
          !showCompletedOnly || completedChapters.has(chapter.slug);
        const matchesRemaining =
          !showRemainingOnly || !completedChapters.has(chapter.slug);
        const matchesQuery =
          !normalizedQuery ||
          [chapter.title, chapter.section, chapter.summary]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);
        return (
          matchesSaved &&
          matchesCompleted &&
          matchesRemaining &&
          matchesQuery
        );
      }),
    [
      bookmarkedChapters,
      chapters,
      completedChapters,
      normalizedQuery,
      showCompletedOnly,
      showRemainingOnly,
      showSavedOnly,
    ],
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
  const sectionTitles = Object.keys(sections);
  const allSectionsCollapsed =
    sectionTitles.length > 0 &&
    sectionTitles.every((sectionTitle) => collapsedSections.has(sectionTitle));
  const hasCollapsedSections = sectionTitles.some((sectionTitle) =>
    collapsedSections.has(sectionTitle),
  );

  function toggleSection(sectionTitle: string) {
    const next = new Set(collapsedSections);
    if (next.has(sectionTitle)) {
      next.delete(sectionTitle);
    } else {
      next.add(sectionTitle);
    }
    updateCollapsedSections(next);
  }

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
        <div className="mt-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>Tutorial progress</span>
            <span>{completionPercent}%</span>
          </div>
          <div
            className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-label={languageSlug + " tutorial completion"}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={completionPercent}
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: completionPercent + "%" }}
            />
          </div>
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
        <button
          type="button"
          aria-pressed={showCompletedOnly}
          onClick={() => {
            const next = !showCompletedOnly;
            setShowCompletedOnly(next);
            if (next) {
              setShowRemainingOnly(false);
            }
          }}
          className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
            showCompletedOnly
              ? "border-emerald-300 bg-emerald-50 text-emerald-800"
              : "border-white/70 bg-white/70 text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
          }`}
        >
          <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
          {showCompletedOnly ? "Showing completed lessons" : "Show completed only"}
        </button>
        <button
          type="button"
          aria-pressed={showRemainingOnly}
          onClick={() => {
            const next = !showRemainingOnly;
            setShowRemainingOnly(next);
            if (next) {
              setShowCompletedOnly(false);
            }
          }}
          className={`mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
            showRemainingOnly
              ? "border-sky-300 bg-sky-50 text-sky-800"
              : "border-white/70 bg-white/70 text-slate-600 hover:border-sky-300 hover:text-sky-700"
          }`}
        >
          <ListTodo aria-hidden="true" className="h-3.5 w-3.5" />
          {showRemainingOnly ? "Showing remaining lessons" : "Show remaining only"}
        </button>
        <div className="relative mt-2">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
          />
          <label className="sr-only" htmlFor={`sidebar-search-${languageSlug}`}>
            Search {languageSlug} chapters
          </label>
          <input
            id={`sidebar-search-${languageSlug}`}
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search chapters..."
            className="w-full rounded-xl border border-white/70 bg-white/70 py-2 pl-8 pr-8 text-xs text-slate-700 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear chapter search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X aria-hidden="true" className="h-3 w-3" />
            </button>
          ) : null}
        </div>
        {hasFilters ? (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setShowSavedOnly(false);
              setShowCompletedOnly(false);
              setShowRemainingOnly(false);
            }}
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/70 bg-white/70 px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            Reset filters
          </button>
        ) : null}
      </div>

      <div className="space-y-6">
        {!hasFilters && sectionTitles.length > 0 ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => updateCollapsedSections(new Set(sectionTitles))}
              disabled={allSectionsCollapsed}
              title="Collapse all sections and remember this layout"
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-white/70 bg-white/70 px-2 py-1.5 text-[11px] font-bold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-default disabled:opacity-50"
            >
              <ChevronRight aria-hidden="true" className="h-3 w-3" />
              Collapse all
            </button>
            <button
              type="button"
              onClick={() => updateCollapsedSections(new Set())}
              disabled={!hasCollapsedSections}
              title="Expand all sections and remember this layout"
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-white/70 bg-white/70 px-2 py-1.5 text-[11px] font-bold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-default disabled:opacity-50"
            >
              <ChevronDown aria-hidden="true" className="h-3 w-3" />
              Expand all
            </button>
          </div>
        ) : null}
        {visibleChapters.length === 0 &&
          (showSavedOnly ||
            showCompletedOnly ||
            showRemainingOnly ||
            normalizedQuery) && (
          <p className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
            {normalizedQuery
              ? "No chapters match your search."
              : showSavedOnly
                ? "No saved lessons in this tutorial yet. Open a lesson and choose Save lesson to add it here."
                : showCompletedOnly
                  ? "No completed lessons in this tutorial yet. Mark a lesson complete to see it here."
                  : "You have completed every lesson in this tutorial. Turn off the remaining filter to review them."}
          </p>
        )}
        {Object.entries(sections).map(
          ([sectionTitle, sectionChapters], sectionIndex) => {
            const sectionId = `sidebar-section-${languageSlug}-${sectionIndex}`;
            const isCollapsed =
              !hasFilters && collapsedSections.has(sectionTitle);
            const sectionCompletedCount = sectionChapters.filter((chap) =>
              completedChapters.has(chap.slug),
            ).length;
            const isSectionComplete =
              sectionChapters.length > 0 &&
              sectionCompletedCount === sectionChapters.length;

            return (
              <div key={sectionTitle}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={hasFilters}
                    aria-expanded={!isCollapsed}
                    aria-controls={sectionId}
                    title={
                      hasFilters
                        ? "Clear filters to collapse sections"
                        : isCollapsed
                          ? "Expand section"
                          : "Collapse section"
                    }
                    onClick={() => toggleSection(sectionTitle)}
                    className="inline-flex min-w-0 items-center gap-1 text-left text-xs font-bold uppercase tracking-wider text-gray-500 transition hover:text-emerald-700 disabled:cursor-default disabled:opacity-70 disabled:hover:text-gray-500"
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isCollapsed ? "-rotate-90" : ""
                      }`}
                    />
                    <span className="truncate">{sectionTitle}</span>
                  </button>
                  <span
                    title={`${sectionCompletedCount} of ${sectionChapters.length} lessons completed`}
                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums ${
                      isSectionComplete
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {sectionCompletedCount}/{sectionChapters.length}
                  </span>
                </div>
                <ul id={sectionId} hidden={isCollapsed} className="space-y-0.5">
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
                                isActive && (
                                  <ChevronRight className="h-3.5 w-3.5" />
                                )
                              )}
                            </span>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          },
        )}
      </div>
    </aside>
  );
}

// claymorphism: applied to src\components\Sidebar.tsx
