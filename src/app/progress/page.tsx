"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Circle, Trophy } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import { useLearningState } from "@/components/LearningStateProvider";

export default function ProgressPage() {
  const { completedChapters, hasLoaded } = useLearningState();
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
      </header>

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
