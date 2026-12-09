import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import type { NextLesson } from "@/lib/next-lesson";

export default function NextLessonCard({
  lesson,
  completedCount,
  totalChapters,
}: {
  lesson: NextLesson | null;
  completedCount: number;
  totalChapters: number;
}) {
  return (
    <section
      aria-labelledby="next-lesson-heading"
      className="mb-8 overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-600 to-teal-500 p-5 text-white shadow-lg shadow-emerald-600/20 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
            {lesson ? (
              <BookOpen aria-hidden="true" className="h-5 w-5" />
            ) : (
              <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
            )}
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-100">
              Continue learning
            </p>
            <h2 id="next-lesson-heading" className="mt-1 text-xl font-black">
              {lesson ? lesson.chapterTitle : "Every lesson is complete"}
            </h2>
            <p className="mt-1 text-sm text-emerald-50/90">
              {lesson
                ? `${lesson.languageName} · ${completedCount} of ${totalChapters} lessons complete`
                : "You have completed every available lesson. Explore a new learning path next."}
            </p>
          </div>
        </div>
        <Link
          href={lesson?.href ?? "/courses"}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
        >
          {lesson ? "Open next lesson" : "Browse courses"}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
