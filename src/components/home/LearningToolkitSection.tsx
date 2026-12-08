import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  TrendingUp,
} from "lucide-react";

const learningFeatures = [
  {
    icon: BookOpen,
    title: "Learn step by step",
    description:
      "Short, focused lessons take you from your first line of code to practical concepts.",
    href: "/tutorials/python/python-intro",
    action: "Browse tutorials",
    tint: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: Code2,
    title: "Practice as you go",
    description:
      "Try interactive examples and check your understanding with hands-on exercises.",
    href: "/exercises",
    action: "Explore exercises",
    tint: "bg-sky-50 text-sky-700",
  },
  {
    icon: TrendingUp,
    title: "See your progress",
    description:
      "Keep track of completed lessons and pick up right where you left off.",
    href: "/progress",
    action: "View progress",
    tint: "bg-violet-50 text-violet-700",
  },
];

export default function LearningToolkitSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
            Your learning toolkit
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Learn it. Try it. Own it.
          </h2>
        </div>
        <Link
          href="/certificates"
          className="inline-flex items-center gap-2 self-start rounded-2xl border border-white/70 bg-white/85 px-4 py-2.5 text-sm font-bold text-slate-700 shadow-[0_18px_44px_-28px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700 sm:self-auto"
        >
          <Award aria-hidden="true" className="h-4 w-4" />
          Explore certificates
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {learningFeatures.map(({ icon: Icon, ...feature }) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="group rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-slate-200/60"
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.tint} transition group-hover:scale-105`}
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-lg font-bold text-slate-900">
              {feature.title}
            </h3>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
              {feature.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
              {feature.action}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition group-hover:translate-x-1"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
