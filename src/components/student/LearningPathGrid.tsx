import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck } from "lucide-react";
import type { LearningPathCardDto } from "@/dto/student.dto";

interface LearningPathGridProps {
  paths: LearningPathCardDto[];
}

export default function LearningPathGrid({ paths }: LearningPathGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {paths.map((path) => (
        <article
          key={path.id}
          className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-4">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black"
              style={{ backgroundColor: `${path.color}18`, color: path.color }}
            >
              {path.icon}
            </span>
            <div className="flex flex-wrap justify-end gap-2">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                {path.categoryLabel}
              </span>
              {path.level ? (
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  {path.level}
                </span>
              ) : null}
            </div>
          </div>

          <h3 className="mt-4 text-xl font-bold text-slate-900">{path.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {path.tagline}
          </p>

          {path.advancedTopics.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {path.advancedTopics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                >
                  {topic}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm font-semibold">
            <Link
              href={`/tutorials/${path.slug}/${path.defaultChapter}`}
              className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800"
            >
              <BookOpen className="h-4 w-4" />
              Start learning
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/quizzes/${path.slug}`}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900"
            >
              <ClipboardCheck className="h-4 w-4" />
              Quiz
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
