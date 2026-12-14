import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CircleHelp } from "lucide-react";
import { HELP_ARTICLES } from "@/data/help";

export const metadata: Metadata = {
  title: "Help center",
  description:
    "Find answers about lessons, progress, quizzes, certificates, and offline learning.",
};

export default function HelpPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
      <header className="rounded-3xl bg-slate-950 p-7 text-white sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-semibold text-emerald-300">
          <CircleHelp aria-hidden="true" className="h-4 w-4" />
          Learner support
        </div>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">
          How can we help?
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
          Find practical answers about using tutorials, saving your progress,
          taking quizzes, and learning offline.
        </p>
        <Link
          href="/courses"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-300 transition hover:text-emerald-200"
        >
          Browse learning resources
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </header>

      <section aria-labelledby="help-articles-heading" className="mt-9">
        <h2
          id="help-articles-heading"
          className="text-xl font-extrabold text-slate-900"
        >
          Common questions
        </h2>
        <div className="mt-4 space-y-3">
          {HELP_ARTICLES.map((article) => (
            <details
              key={article.id}
              id={article.id}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-start gap-3 font-bold text-slate-900 marker:hidden">
                <BookOpen
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                />
                <span className="flex-1">{article.question}</span>
                <span
                  aria-hidden="true"
                  className="text-lg leading-5 text-emerald-700 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="ml-7 mt-3 text-sm leading-6 text-slate-600">
                {article.answer}
              </p>
              <p className="ml-7 mt-3 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                {article.category}
              </p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
