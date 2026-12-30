"use client";

import { useState } from "react";
import {
  ArrowUpDown,
  BookOpen,
  CheckCircle2,
  Copy,
  Flame,
  Lock,
  Search,
  Target,
  Trophy,
  X,
} from "lucide-react";
import type { Achievement, AchievementIcon } from "@/lib/achievements";

const ICONS: Record<AchievementIcon, typeof BookOpen> = {
  book: BookOpen,
  flame: Flame,
  trophy: Trophy,
  target: Target,
};

type AchievementFilter = "all" | "unlocked" | "in-progress";
type AchievementSort = "default" | "progress";

export default function AchievementsSection({
  achievements,
}: {
  achievements: Achievement[];
}) {
  const unlockedCount = achievements.filter((item) => item.unlocked).length;
  const inProgressCount = achievements.length - unlockedCount;
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<AchievementFilter>("all");
  const [sortBy, setSortBy] = useState<AchievementSort>("default");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filterOptions: {
    value: AchievementFilter;
    label: string;
    count: number;
  }[] = [
    { value: "all", label: "All", count: achievements.length },
    { value: "unlocked", label: "Unlocked", count: unlockedCount },
    { value: "in-progress", label: "In progress", count: inProgressCount },
  ];
  const visibleAchievements = achievements
    .filter((item) => {
      const matchesFilter =
        filter === "all"
          ? true
          : filter === "unlocked"
            ? item.unlocked
            : !item.unlocked;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${item.title} ${item.description}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    })
    .sort((left, right) => {
      if (sortBy === "default") {
        return 0;
      }
      if (left.unlocked !== right.unlocked) {
        return left.unlocked ? 1 : -1;
      }
      if (left.unlocked && right.unlocked) {
        return 0;
      }
      const leftProgress =
        left.target > 0 ? left.current / left.target : 0;
      const rightProgress =
        right.target > 0 ? right.current / right.target : 0;
      if (rightProgress !== leftProgress) {
        return rightProgress - leftProgress;
      }
      return left.title.localeCompare(right.title);
    });

  async function copySummary() {
    const unlockedTitles = achievements
      .filter((item) => item.unlocked)
      .map((item) => item.title);
    const summary =
      "Achievements: " +
      unlockedCount +
      " of " +
      achievements.length +
      " unlocked." +
      (unlockedTitles.length > 0
        ? " Unlocked: " + unlockedTitles.join(", ") + "."
        : "");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-labelledby="achievements-heading"
      className="mb-8 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Milestones
          </p>
          <h2
            id="achievements-heading"
            className="mt-1 text-lg font-bold text-slate-900"
          >
            Achievements
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Unlock badges as your learning habit grows.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
            {unlockedCount} of {achievements.length} unlocked
          </span>
          <button
            type="button"
            onClick={() => void copySummary()}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-white px-3 py-1.5 text-xs font-bold text-amber-800 transition hover:border-amber-300 hover:bg-amber-50"
          >
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            {copied ? "Summary copied" : "Copy summary"}
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label className="relative block max-w-md">
          <span className="sr-only">Search achievements</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search achievements by title or description..."
            className="w-full rounded-full border border-slate-200 bg-white py-2 pl-10 pr-9 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-amber-300 focus:ring-2 focus:ring-amber-100"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear achievement search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter achievements"
        >
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                filter === option.value
                  ? "border-amber-300 bg-amber-100 text-amber-900"
                  : "border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-800"
              }`}
            >
              {option.label} ({option.count})
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <ArrowUpDown aria-hidden="true" className="h-3.5 w-3.5" />
            <span className="sr-only">Sort achievements</span>
            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value as AchievementSort)
              }
              aria-label="Sort achievements"
              className="rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-100"
            >
              <option value="default">Default order</option>
              <option value="progress">Closest to unlock</option>
            </select>
          </label>
          <p
            className="text-xs font-semibold text-slate-500"
            aria-live="polite"
          >
            Showing {visibleAchievements.length} of {achievements.length} badges
          </p>
        </div>
      </div>

      {visibleAchievements.length === 0 ? (
        <p className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-600">
          {normalizedQuery.length > 0
            ? "No achievements match your search. Try another keyword or clear the search."
            : "No achievements match this view yet."}
        </p>
      ) : (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {visibleAchievements.map((achievement) => {
          const Icon = ICONS[achievement.icon];
          const percent = Math.min(
            100,
            Math.round((achievement.current / achievement.target) * 100),
          );

          return (
            <li
              key={achievement.id}
              className={`rounded-2xl border p-4 transition ${
                achievement.unlocked
                  ? "border-emerald-200 bg-emerald-50/70"
                  : "border-slate-200 bg-slate-50/80"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    achievement.unlocked
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-slate-400"
                  }`}
                >
                  {achievement.unlocked ? (
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <Lock aria-hidden="true" className="h-4 w-4" />
                  )}
                </span>
                {achievement.unlocked && (
                  <CheckCircle2
                    aria-label="Unlocked"
                    className="h-4 w-4 text-emerald-600"
                  />
                )}
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                {achievement.title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                {achievement.description}
              </p>
              <div
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-white"
                role="progressbar"
                aria-label={`${achievement.title} progress`}
                aria-valuemin={0}
                aria-valuemax={achievement.target}
                aria-valuenow={Math.min(
                  achievement.current,
                  achievement.target,
                )}
              >
                <div
                  className={`h-full rounded-full ${
                    achievement.unlocked ? "bg-emerald-500" : "bg-slate-300"
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] font-semibold text-slate-500">
                {Math.min(achievement.current, achievement.target)} /{" "}
                {achievement.target}
              </p>
            </li>
          );
          })}
        </ul>
      )}
    </section>
  );
}
