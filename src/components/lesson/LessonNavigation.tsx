import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function LessonNavigation({
  prevHref,
  nextHref,
  prevTitle,
  nextTitle,
  position = "top",
}: {
  prevHref: string | null;
  nextHref: string | null;
  prevTitle?: string;
  nextTitle?: string;
  position?: "top" | "bottom";
}) {
  const wrapperClasses =
    position === "top"
      ? "mb-8 flex items-center justify-between gap-3 border-b border-slate-200/70 pb-4"
      : "mt-12 flex items-center justify-between gap-3 border-t border-slate-200/70 pt-6";

  return (
    <div className={wrapperClasses}>
      {prevHref ? (
        <Link
          href={prevHref}
          className="inline-flex max-w-[48%] items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700"
        >
          <ChevronLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span className="truncate">
            Previous{prevTitle ? `: ${prevTitle}` : ""}
          </span>
        </Link>
      ) : (
        <span />
      )}

      {nextHref ? (
        <Link
          href={nextHref}
          className="ml-auto inline-flex max-w-[48%] items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-400"
        >
          <span className="truncate">
            Next{nextTitle ? `: ${nextTitle}` : ""}
          </span>
          <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0" />
        </Link>
      ) : null}
    </div>
  );
}
