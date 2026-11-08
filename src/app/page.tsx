import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import TutorialSearch from "@/components/TutorialSearch";
import RecentlyViewedLessons from "@/components/RecentlyViewedLessons";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

const totalChapters = Object.values(TUTORIALS_BY_LANGUAGE).reduce(
  (total, chapters) => total + chapters.length,
  0,
);

const learningFeatures = [
  {
    icon: BookOpen,
    title: "Learn step by step",
    description:
      "Short, focused lessons take you from your first line of code to practical concepts.",
    href: "/tutorials/python/python-intro",
    action: "Browse tutorials",
  },
  {
    icon: Code2,
    title: "Practice as you go",
    description:
      "Try interactive examples and check your understanding with hands-on exercises.",
    href: "/exercises",
    action: "Explore exercises",
  },
  {
    icon: TrendingUp,
    title: "See your progress",
    description:
      "Keep track of lessons completed and pick up right where you left off.",
    href: "/progress",
    action: "View progress",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#f7f9fc]">
      <section className="relative isolate overflow-hidden bg-[#101b2d] px-4 py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-emerald-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-56 -left-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-sky-400/10 blur-3xl"
        />

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-4 w-4" />
              A clearer way to learn to code
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
              Build real skills,
              <span className="block text-emerald-300">one lesson at a time.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Learn popular programming languages with clear tutorials,
              interactive examples, and a learning path that moves at your pace.
            </p>

            <div className="mt-8 max-w-xl rounded-2xl bg-white p-2 shadow-2xl shadow-black/20">
              <TutorialSearch
                inputClassName="w-full rounded-xl bg-transparent py-3 pl-4 pr-12 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#04AA6D]"
                placeholder="What do you want to learn?"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-300">
              <span className="font-semibold text-slate-400">Popular:</span>
              {["Python", "JavaScript", "HTML", "SQL"].map((name) => {
                const language = AVAILABLE_LANGUAGES.find(
                  (item) => item.name === name,
                );
                return language ? (
                  <Link
                    key={language.id}
                    href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                    className="rounded-full border border-white/10 px-3 py-1 transition hover:border-emerald-300/50 hover:text-emerald-200"
                  >
                    {language.name}
                  </Link>
                ) : null;
              })}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-400/20 to-sky-400/10 blur-2xl" />
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                    Your learning space
                  </p>
                  <h2 className="mt-1 text-lg font-bold">Start where you are</h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <Code2 className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {AVAILABLE_LANGUAGES.slice(0, 4).map((language, index) => (
                  <Link
                    key={language.id}
                    href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                    className="group flex items-center gap-3 rounded-2xl border border-white/5 bg-[#111f33] p-3 transition hover:border-emerald-300/30 hover:bg-[#17283e]"
                  >
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                      style={{ backgroundColor: `${language.color}25` }}
                    >
                      {language.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{language.name}</span>
                      <span className="mt-0.5 block truncate text-xs text-slate-400">
                        {language.tagline}
                      </span>
                    </span>
                    {index === 0 ? (
                      <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-300">
                        Popular
                      </span>
                    ) : (
                      <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-1 group-hover:text-emerald-300" />
                    )}
                  </Link>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-2xl font-black text-white">
                    {AVAILABLE_LANGUAGES.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">learning paths</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-2xl font-black text-white">{totalChapters}</p>
                  <p className="mt-1 text-xs text-slate-400">guided lessons</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RecentlyViewedLessons />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#04AA6D]">
              Learning that moves with you
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to make progress
            </h2>
          </div>
          <Link
            href="/certificates"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-emerald-300 hover:text-emerald-700 sm:self-auto"
          >
            <Award className="h-4 w-4" />
            Explore certificates
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {learningFeatures.map(({ icon: Icon, ...feature }) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-200/60"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-100">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                {feature.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                {feature.action}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#04AA6D]">
                Choose your next step
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
                Explore learning paths
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-600">
              From web fundamentals to systems languages, start with a topic
              that interests you and build from there.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AVAILABLE_LANGUAGES.map((language) => (
              <article
                key={language.id}
                className="group rounded-2xl border border-slate-200 bg-[#fbfcfe] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
                    style={{ backgroundColor: `${language.color}18` }}
                    aria-hidden="true"
                  >
                    {language.icon}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <h3 className="mt-4 font-bold text-slate-900">{language.name}</h3>
                <p className="mt-1 min-h-10 text-xs leading-5 text-slate-600">
                  {language.tagline}
                </p>
                <Link
                  href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700"
                >
                  Start learning
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
