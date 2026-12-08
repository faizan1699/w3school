import Link from "next/link";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import GitHubRepoCard from "@/components/student/GitHubRepoCard";
import type { StudentHubHeroDto } from "@/dto/student.dto";

interface StudentHubHeroProps {
  data: StudentHubHeroDto;
}

export default function StudentHubHero({ data }: StudentHubHeroProps) {
  const stats = [
    { label: "Learning paths", value: data.pathsCount },
    { label: "Free courses", value: data.freeCoursesCount },
    { label: "Study methods", value: data.methodsCount },
  ];

  return (
    <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-4 py-14 text-white sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <Sparkles className="h-4 w-4" />
            Student learning hub
          </div>
          <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            Learn smarter, not just longer.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Pick a study method, follow an advanced language path, and continue
            with trusted free courses. Every path includes lessons, exercises,
            and a quiz.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="#learning-paths"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
            >
              Browse learning paths
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#free-courses"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              Free courses
              <GraduationCap className="h-4 w-4" />
            </a>
          </div>
          <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/5 p-3">
                <dt className="text-[11px] uppercase tracking-wide text-slate-400">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-2xl font-black text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <GitHubRepoCard repo={data.repo} />
      </div>
    </section>
  );
}
