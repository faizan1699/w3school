import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

const totalChapters = AVAILABLE_LANGUAGES.reduce(
  (total, language) => total + language.chaptersCount,
  0,
);

export default function CertificatesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="relative overflow-hidden bg-slate-950 px-4 py-16 text-white sm:py-20">
        <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-[#04AA6D]/20 blur-3xl" />
        <div className="absolute -bottom-48 left-1/4 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-emerald-300">
            <Sparkles className="h-4 w-4" />
            Learn today. Get certified next.
          </div>

          <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Make your skills
                <span className="text-emerald-400"> stand out.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Choose a learning path, build practical programming skills, and
                get ready to prove what you know. Explore every available
                language in one place.
              </p>
            </div>

            <div className="flex gap-8 border-t border-white/15 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div>
                <p className="text-3xl font-bold">{AVAILABLE_LANGUAGES.length}</p>
                <p className="mt-1 text-sm text-slate-400">learning paths</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{totalChapters}</p>
                <p className="mt-1 text-sm text-slate-400">tutorial chapters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#04AA6D]">
              Find your next skill
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Explore certification paths
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            Start with the tutorials and build a strong foundation. Certificate
            assessments are coming soon.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AVAILABLE_LANGUAGES.map((language) => (
            <article
              key={language.id}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
                  style={{ backgroundColor: `${language.color}18` }}
                  aria-hidden="true"
                >
                  {language.icon}
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Guide available
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {language.name}
              </h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                {language.tagline}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                <BookOpen className="h-4 w-4" />
                {language.chaptersCount} tutorial chapters
              </div>

              <Link
                href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-bold text-white transition hover:bg-[#04AA6D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04AA6D]"
              >
                Explore {language.name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-center sm:flex-row sm:text-left">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#04AA6D] shadow-sm">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              Your next achievement starts here
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Pick a language above and continue learning at your own pace.
              We&apos;re working on certificate assessments.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
