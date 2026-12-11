import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { Chapter } from "@/types/tutorial";

export default function LessonRelated({
  chapters,
  currentSlug,
  languageSlug,
}: {
  chapters: Chapter[];
  currentSlug: string;
  languageSlug: string;
}) {
  const current = chapters.find((chapter) => chapter.slug === currentSlug);
  if (!current) {
    return null;
  }

  const related = chapters
    .filter(
      (chapter) =>
        chapter.slug !== currentSlug && chapter.section === current.section,
    )
    .slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-lessons-heading"
      className="mt-10 border-t border-slate-200 pt-8 print:hidden"
    >
      <div className="flex items-center gap-2">
        <BookOpen aria-hidden="true" className="h-4 w-4 text-emerald-600" />
        <h2
          id="related-lessons-heading"
          className="text-lg font-bold text-slate-900"
        >
          Continue this section
        </h2>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {related.map((chapter) => (
          <Link
            key={chapter.slug}
            href={`/tutorials/${languageSlug}/${chapter.slug}`}
            className="group rounded-2xl border border-white/70 bg-white/80 p-4 shadow-[0_18px_44px_-32px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 transition hover:border-emerald-200 hover:bg-white"
          >
            <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
              {chapter.section}
            </span>
            <span className="mt-1 block text-sm font-bold leading-5 text-slate-900 group-hover:text-emerald-800">
              {chapter.title}
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-slate-500">
              Open lesson
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
              />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
