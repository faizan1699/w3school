import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp } from "lucide-react";
import { HELP_ARTICLES } from "@/data/help";
import HelpArticleSearch from "@/components/HelpArticleSearch";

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
        <HelpArticleSearch articles={HELP_ARTICLES} />
      </section>
    </main>
  );
}
