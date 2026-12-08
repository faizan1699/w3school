import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import TutorialSearch from "@/components/TutorialSearch";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

interface HomeHeroProps {
  totalChapters: number;
}

const POPULAR_PATHS = ["Python", "JavaScript", "HTML", "SQL"];

export default function HomeHero({ totalChapters }: HomeHeroProps) {
  return (
    <section className="home-hero relative isolate border-b border-white/60 bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-4 py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="absolute -right-36 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-emerald-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 left-1/4 -z-10 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-emerald-800 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            A clearer way to learn to code
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[4.25rem]">
            Make your next
            <span className="block text-emerald-700">big idea real.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Friendly tutorials, hands-on practice, and a learning path that
            moves at your pace. Start with one lesson and see where it takes
            you.
          </p>

          <div className="mt-8 max-w-xl rounded-3xl border border-white/70 bg-white/80 p-2 shadow-[0_30px_70px_-40px_rgba(15,23,42,0.5)] ring-1 ring-white/60 backdrop-blur">
            <TutorialSearch
              inputClassName="w-full rounded-xl bg-transparent py-3 pl-4 pr-12 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              placeholder="What do you want to learn?"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-slate-500">
              Try a popular path
            </span>
            {POPULAR_PATHS.map((name) => {
              const language = AVAILABLE_LANGUAGES.find(
                (item) => item.name === name,
              );
              return language ? (
                <Link
                  key={language.id}
                  href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                  className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {language.name}
                </Link>
              ) : null;
            })}
          </div>

          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200/80 pt-6">
            <div>
              <p className="text-2xl font-black tracking-tight text-slate-900">
                {AVAILABLE_LANGUAGES.length}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                learning paths
              </p>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <p className="text-2xl font-black tracking-tight text-slate-900">
                {totalChapters}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                guided lessons
              </p>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <p className="text-2xl font-black tracking-tight text-slate-900">
                Learn by doing
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                examples and quizzes
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-emerald-200/70 via-sky-100/50 to-violet-100/60 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-500">
                hello_world.py
              </span>
              <span className="w-10" />
            </div>
            <div className="bg-[#111827] px-5 py-7 font-mono text-sm leading-8 text-slate-300 sm:px-7 sm:py-9">
              <p>
                <span className="mr-5 select-none text-slate-600">1</span>
                <span className="text-violet-300">def</span>{" "}
                <span className="text-sky-300">say_hello</span>
                <span className="text-slate-400">():</span>
              </p>
              <p>
                <span className="mr-5 select-none text-slate-600">2</span>
                <span className="ml-5 text-emerald-300">message</span>
                <span className="text-slate-400"> = </span>
                <span className="text-amber-200">
                  &quot;Your next idea starts here.&quot;
                </span>
              </p>
              <p>
                <span className="mr-5 select-none text-slate-600">3</span>
                <span className="ml-5 text-sky-300">print</span>
                <span className="text-slate-400">(</span>
                <span className="text-emerald-300">message</span>
                <span className="text-slate-400">)</span>
              </p>
              <p className="mt-4 border-t border-white/10 pt-4 text-slate-400">
                <span className="mr-5 select-none text-slate-600">&gt;</span>
                Your next idea starts here.
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-emerald-400 align-middle" />
              </p>
            </div>
            <div className="flex items-center justify-between gap-4 bg-white px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg">
                  🐍
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Start with Python
                  </p>
                  <p className="text-xs text-slate-500">
                    Your first steps, made simple
                  </p>
                </div>
              </div>
              <Link
                href="/tutorials/python/python-intro"
                aria-label="Start the Python tutorial"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white transition hover:bg-emerald-700"
              >
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
