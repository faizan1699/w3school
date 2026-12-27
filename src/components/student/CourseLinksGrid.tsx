"use client";

import { useMemo, useState } from "react";
import { ArrowUpDown, BadgeCheck, ExternalLink, GraduationCap, Search, X } from "lucide-react";
import type { CourseLinkDto } from "@/dto/student.dto";

type CourseSort = "recommended" | "title" | "provider" | "level";

const LEVEL_ORDER = {
  Beginner: 0,
  Intermediate: 1,
  Advanced: 2,
} as const;

interface CourseLinksGridProps {
  courses: CourseLinkDto[];
}

export default function CourseLinksGrid({ courses }: CourseLinksGridProps) {
  const [query, setQuery] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState<CourseSort>("recommended");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredCourses = useMemo(
    () =>
      courses.filter((course) => {
        const matchesFree = !freeOnly || course.free;
        const matchesQuery =
          !normalizedQuery ||
          [
            course.title,
            course.provider,
            course.level,
            course.description,
            course.category,
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);
        return matchesFree && matchesQuery;
      }),
    [courses, freeOnly, normalizedQuery],
  );
  const sortedCourses = useMemo(() => {
    if (sortBy === "recommended") {
      return filteredCourses;
    }
    return [...filteredCourses].sort((left, right) => {
      if (sortBy === "title") {
        return left.title.localeCompare(right.title);
      }
      if (sortBy === "provider") {
        return (
          left.provider.localeCompare(right.provider) ||
          left.title.localeCompare(right.title)
        );
      }
      return (
        LEVEL_ORDER[left.level] - LEVEL_ORDER[right.level] ||
        left.title.localeCompare(right.title)
      );
    });
  }, [filteredCourses, sortBy]);
  const hasFilters =
    normalizedQuery.length > 0 || freeOnly || sortBy !== "recommended";

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search courses</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search courses by title, provider, or topic..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </label>
        <button
          type="button"
          aria-pressed={freeOnly}
          onClick={() => setFreeOnly((current) => !current)}
          className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold transition ${
            freeOnly
              ? "border-emerald-300 bg-emerald-50 text-emerald-800"
              : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
          }`}
        >
          <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5" />
          {freeOnly ? "Showing free only" : "Free only"}
        </button>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
          <ArrowUpDown aria-hidden="true" className="h-4 w-4" />
          <span className="sr-only sm:not-sr-only">Sort</span>
          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as CourseSort)}
            className="rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          >
            <option value="recommended">Recommended</option>
            <option value="title">Title A-Z</option>
            <option value="provider">Provider A-Z</option>
            <option value="level">Level</option>
          </select>
        </label>
        {hasFilters ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFreeOnly(false);
              setSortBy("recommended");
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <X aria-hidden="true" className="h-3.5 w-3.5" />
            Clear
          </button>
        ) : null}
      </div>

      <p className="mt-4 text-xs font-semibold text-slate-500" aria-live="polite">
        Showing {sortedCourses.length} of {courses.length} courses
      </p>

      {sortedCourses.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
          <p className="font-bold text-slate-800">No courses match.</p>
          <p className="mt-1 text-sm text-slate-600">
            Try another keyword or clear the free-only filter.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {sortedCourses.map((course) => (
            <a
              key={course.url}
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {course.free ? "Free" : "Paid"}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                {course.title}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {course.provider} · {course.level}
              </p>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                {course.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                Open course
                <ExternalLink className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
