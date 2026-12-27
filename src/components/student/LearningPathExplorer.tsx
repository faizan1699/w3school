"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import LearningPathGrid from "./LearningPathGrid";
import type { LearningPathCardDto } from "@/dto/student.dto";
import type { LearningCategory, LearningLevel } from "@/types/tutorial";

const LEVELS: (LearningLevel | "all")[] = [
  "all",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export default function LearningPathExplorer({
  paths,
  categoryOrder,
  categoryLabels,
}: {
  paths: LearningPathCardDto[];
  categoryOrder: LearningCategory[];
  categoryLabels: Record<LearningCategory, string>;
}) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<LearningLevel | "all">("all");
  const [category, setCategory] = useState<LearningCategory | "all">("all");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPaths = useMemo(
    () =>
      paths.filter((path) => {
        const matchesLevel = level === "all" || path.level === level;
        const matchesCategory =
          category === "all" || path.category === category;
        const matchesQuery =
          !normalizedQuery ||
          [path.name, path.tagline, path.description, ...path.advancedTopics]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);
        return matchesLevel && matchesCategory && matchesQuery;
      }),
    [category, level, normalizedQuery, paths],
  );

  const hasFilters =
    normalizedQuery.length > 0 || level !== "all" || category !== "all";

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search learning paths</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search languages, topics, or skills..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </label>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
          <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
          <span className="sr-only sm:not-sr-only">Category</span>
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as LearningCategory | "all")
            }
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          >
            <option value="all">All categories</option>
            {categoryOrder.map((item) => (
              <option key={item} value={item}>
                {categoryLabels[item]}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
          <span className="sr-only sm:not-sr-only">Level</span>
          <select
            value={level}
            onChange={(event) =>
              setLevel(event.target.value as LearningLevel | "all")
            }
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          >
            {LEVELS.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All levels" : item}
              </option>
            ))}
          </select>
        </label>
        {hasFilters ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setLevel("all");
              setCategory("all");
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
            Clear
          </button>
        ) : null}
      </div>

      <p className="mt-4 text-xs font-semibold text-slate-500" aria-live="polite">
        Showing {filteredPaths.length} of {paths.length} learning paths
      </p>

      {filteredPaths.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
          <p className="font-bold text-slate-800">No learning paths match.</p>
          <p className="mt-1 text-sm text-slate-600">
            Try a different keyword or clear the category and level filters.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {categoryOrder.map((category) => {
            const categoryPaths = filteredPaths.filter(
              (path) => path.category === category,
            );
            if (categoryPaths.length === 0) return null;
            return (
              <div key={category}>
                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-xl font-bold text-slate-900">
                    {categoryLabels[category]}
                  </h3>
                  <span className="text-xs font-semibold text-slate-500">
                    {categoryPaths.length} path{categoryPaths.length === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="mt-5">
                  <LearningPathGrid paths={categoryPaths} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
