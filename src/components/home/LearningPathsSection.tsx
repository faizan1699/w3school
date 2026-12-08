import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { LEARNING_CATEGORY_LABELS } from "@/data/student-resources";
import type { LearningCategory } from "@/types/tutorial";

const CATEGORY_ORDER: LearningCategory[] = [
  "foundations",
  "web",
  "systems",
  "mobile",
  "data",
  "ai",
  "tooling",
];

const groupedPaths = CATEGORY_ORDER.map((category) => ({
  category,
  languages: AVAILABLE_LANGUAGES.filter(
    (language) => (language.category ?? "foundations") === category,
  ),
})).filter((group) => group.languages.length > 0);

export default function LearningPathsSection() {
  return (
    <section className="border-y border-white/60 bg-white/80 px-4 py-16 backdrop-blur sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Choose your next step
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
              Categorized learning paths
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 self-start rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-700 sm:self-auto"
          >
            Student hub
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {groupedPaths.map((group) => (
            <a
              key={group.category}
              href={`#path-${group.category}`}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-emerald-300 hover:text-emerald-700"
            >
              {LEARNING_CATEGORY_LABELS[group.category]}
              <span className="ml-1.5 text-slate-400">{group.languages.length}</span>
            </a>
          ))}
        </div>

        <div className="mt-10 space-y-10">
          {groupedPaths.map((group) => (
            <div
              key={group.category}
              id={`path-${group.category}`}
              className="scroll-mt-24"
            >
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-emerald-700" />
                <h3 className="text-lg font-bold text-slate-900">
                  {LEARNING_CATEGORY_LABELS[group.category]}
                </h3>
                <span className="text-xs font-semibold text-slate-400">
                  {group.languages.length} paths
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.languages.map((language) => (
                  <article
                    key={language.id}
                    className="group flex flex-col rounded-2xl border border-slate-200 bg-[#fbfcfe] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                        style={{ backgroundColor: `${language.color}18` }}
                        aria-hidden="true"
                      >
                        {language.icon}
                      </span>
                      <CheckCircle2
                        aria-hidden="true"
                        className="h-4 w-4 text-emerald-600"
                      />
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-slate-900">{language.name}</h4>
                      {language.level ? (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                          {language.level}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 min-h-10 text-xs leading-5 text-slate-600">
                      {language.tagline}
                    </p>
                    {language.advancedTopics?.[0] ? (
                      <p className="mt-3 text-[11px] font-semibold text-emerald-700">
                        Advanced: {language.advancedTopics[0]}
                      </p>
                    ) : null}
                    <Link
                      href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700"
                    >
                      Start learning
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition group-hover:translate-x-1"
                      />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
