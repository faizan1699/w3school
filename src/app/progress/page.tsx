"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, Flame, Trophy } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import { useLearningState } from "@/components/LearningStateProvider";

export default function ProgressPage() {
  const {
    completedChapters,
    completionHistory,
    hasLoaded,
    learningStreak,
    setWeeklyGoal,
    weeklyGoal,
  } = useLearningState();
  const today = new Date();
  const weekStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - ((today.getDay() + 6) % 7),
  );
  const nextWeekStart = new Date(
    weekStart.getFullYear(),
    weekStart.getMonth(),
    weekStart.getDate() + 7,
  );
  const weeklyCompletedCount = new Set(
    completionHistory
      .filter((record) => {
        const completedAt = new Date(record.completedAt);
        return completedAt >= weekStart && completedAt < nextWeekStart;
      })
      .map((record) => record.chapterPath),
  ).size;
  const weeklyProgress = Math.min(
    100,
    (weeklyCompletedCount / weeklyGoal) * 100,
  );
  const totalChapters = AVAILABLE_LANGUAGES.reduce(
    (total, language) =>
      total + (TUTORIALS_BY_LANGUAGE[language.slug]?.length ?? 0),
    0,
  );
  const completedCount = [...completedChapters].filter((slug) =>
    AVAILABLE_LANGUAGES.some((language) =>
      TUTORIALS_BY_LANGUAGE[language.slug]?.some(
        (chapter) => chapter.slug === slug,
      ),
    ),
  ).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <header className="mb-10 rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
        <div className="flex items-center gap-3 text-emerald-300">
          <Trophy className="h-6 w-6" />
          <span className="text-sm font-bold uppercase tracking-wider">
            Your learning journey
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          Learning progress
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
          Mark lessons complete as you learn. Your progress is saved in this
          browser and stays on this device.
        </p>
        <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-4xl font-black text-emerald-300">
            {hasLoaded ? completedCount : "—"}
          </span>
          <span className="text-sm text-slate-300">
            of {totalChapters} lessons completed
          </span>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-white/15"
          role="progressbar"
          aria-label="Overall learning progress"
          aria-valuemin={0}
          aria-valuemax={totalChapters}
          aria-valuenow={hasLoaded ? completedCount : 0}
        >
          <div
            className="h-full rounded-full bg-emerald-400 transition-all"
            style={{
              width: `${totalChapters ? (completedCount / totalChapters) * 100 : 0}%`,
            }}
          />
        </div>
        {hasLoaded && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-300/30 bg-orange-400/10 px-3.5 py-1.5 text-sm font-semibold text-orange-200">
            <Flame
              aria-hidden="true"
              className={`h-4 w-4 ${learningStreak > 0 ? "text-orange-400" : "text-slate-400"}`}
            />
            <span>
              {learningStreak === 0
                ? "No streak yet — complete a lesson today"
                : `${learningStreak}-day streak${learningStreak >= 7 ? " 🔥" : ""}`}
            </span>
          </div>
        )}
      </header>

      <section
        aria-labelledby="weekly-goal-heading"
        className="mb-8 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              This week
            </p>
            <h2
              id="weekly-goal-heading"
              className="mt-1 text-xl font-bold text-slate-900"
            >
              Weekly lesson goal
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {hasLoaded
                ? `${weeklyCompletedCount} of ${weeklyGoal} lessons completed`
                : "Loading your weekly progress..."}
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            Goal
            <select
              value={weeklyGoal}
              disabled={!hasLoaded}
              onChange={(event) => setWeeklyGoal(Number(event.target.value))}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 disabled:cursor-wait disabled:opacity-60"
            >
              {Array.from({ length: 20 }, (_, index) => index + 1).map(
                (goal) => (
                  <option key={goal} value={goal}>
                    {goal} {goal === 1 ? "lesson" : "lessons"}
                  </option>
                ),
              )}
            </select>
            <span className="sr-only">per week</span>
          </label>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-emerald-100"
          role="progressbar"
          aria-label="Weekly lesson goal progress"
          aria-valuemin={0}
          aria-valuemax={weeklyGoal}
          aria-valuenow={hasLoaded ? Math.min(weeklyCompletedCount, weeklyGoal) : 0}
        >
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${weeklyProgress}%` }}
          />
        </div>
        {hasLoaded && weeklyCompletedCount >= weeklyGoal && (
          <p className="mt-3 text-sm font-semibold text-emerald-700">
            Weekly goal reached. Great work!
          </p>
        )}
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        {AVAILABLE_LANGUAGES.map((language) => {
          const chapters = TUTORIALS_BY_LANGUAGE[language.slug] ?? [];
          const languageCompleted = chapters.filter((chapter) =>
            completedChapters.has(chapter.slug),
          ).length;

          return (
            <section
              key={language.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xl">
                    {language.icon}
                  </span>
                  <div>
                    <h2 className="font-bold text-slate-900">
                      {language.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {hasLoaded ? languageCompleted : "—"} of {chapters.length}{" "}
                      lessons
                    </p>
                  </div>
                </div>
                <Link
                  href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                  aria-label={`Continue ${language.name} lessons`}
                  className="rounded-full p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                {chapters.map((chapter) => {
                  const isComplete = completedChapters.has(chapter.slug);
                  const StatusIcon = isComplete ? CheckCircle2 : Circle;

                  return (
                    <li key={chapter.id}>
                      <Link
                        href={`/tutorials/${language.slug}/${chapter.slug}`}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-700 transition hover:bg-slate-50"
                      >
                        <StatusIcon
                          className={`h-4 w-4 ${
                            isComplete ? "text-emerald-600" : "text-slate-300"
                          }`}
                        />
                        <span className="flex-1">{chapter.title}</span>
                        {isComplete && (
                          <span className="text-xs font-medium text-emerald-700">
                            Done
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
