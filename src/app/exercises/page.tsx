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
import { LEARNING_CATEGORY_LABELS } from "@/data/student-resources";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import ExerciseCatalog from "@/components/ExerciseCatalog";

export const metadata: Metadata = {
  title: "Exercises",
  description: "Practice programming with hands-on exercises across all tutorial languages.",
};

export default function ExercisesPage() {
  const catalog = AVAILABLE_LANGUAGES.map((language) => {
    const category = language.category ?? "foundations";
    return {
      id: language.id,
      name: language.name,
      slug: language.slug,
      tagline: language.tagline,
      color: language.color,
      icon: language.icon,
      level: language.level,
      category,
      categoryLabel: LEARNING_CATEGORY_LABELS[category],
      defaultChapter: language.defaultChapter,
      chapterCount: TUTORIALS_BY_LANGUAGE[language.slug]?.length ?? 0,
    };
  });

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

        <ExerciseCatalog languages={catalog} />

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
