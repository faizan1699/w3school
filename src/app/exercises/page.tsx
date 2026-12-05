import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
} from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

export const metadata: Metadata = {
  title: "Exercises",
  description: "Practice programming with hands-on exercises across all tutorial languages.",
};

export default function ExercisesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50">
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-4 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <ClipboardCheck className="h-4 w-4" />
            Practice and prove what you know
          </div>
          <div className="mt-5 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                Exercises & quizzes
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                Take a focused assessment for any learning path. Your results
                are saved to your learning report, and passing earns a
                shareable certificate.
              </p>
            </div>
            <Link
              href="/reports"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              View your reports
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-5">
            <div>
              <p className="text-2xl font-black">{AVAILABLE_LANGUAGES.length}</p>
              <p className="mt-1 text-xs text-slate-400">language quizzes</p>
            </div>
            <div>
              <p className="text-2xl font-black">75%</p>
              <p className="mt-1 text-xs text-slate-400">passing score</p>
            </div>
            <div>
              <p className="text-2xl font-black">4</p>
              <p className="mt-1 text-xs text-slate-400">questions per quiz</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mb-6">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#04AA6D]">
            Choose a learning path
          </p>
          <h2 className="mt-2 text-2xl font-black text-slate-900">
            Ready when you are
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AVAILABLE_LANGUAGES.map((language) => {
            const chapterCount =
              TUTORIALS_BY_LANGUAGE[language.slug]?.length ?? 0;

            return (
              <article
                key={language.id}
                className="group flex flex-col rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
                    style={{ backgroundColor: `${language.color}18` }}
                    aria-hidden="true"
                  >
                    {language.icon}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Quiz available
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {language.name}
                </h3>
                <p className="mt-1 min-h-10 text-sm leading-5 text-slate-600">
                  {language.tagline}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500">
                  <BookOpen className="h-4 w-4" />
                  {chapterCount} tutorial lessons
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  <Link
                    href={`/quizzes/${language.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 shadow-lg shadow-slate-900/20 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#04AA6D]"
                  >
                    Take quiz
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                    aria-label={`Review ${language.name} lessons`}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700"
                  >
                    <BookOpen className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-5 sm:flex-row sm:items-center">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-emerald-700">
            <Award className="h-5 w-5" />
          </span>
          <p className="text-sm leading-6 text-slate-700">
            Pass a quiz with 75% or higher to unlock a course certificate with a
            public verification page.
          </p>
        </div>
      </section>
    </main>
  );
}

// claymorphism: applied to src\app\exercises\page.tsx
