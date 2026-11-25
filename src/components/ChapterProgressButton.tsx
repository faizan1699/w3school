"use client";

import { Bookmark, CheckCircle2 } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";

export default function ChapterProgressButton({
  chapterSlug,
  chapterPath,
}: {
  chapterSlug: string;
  chapterPath: string;
}) {
  const {
    bookmarkedChapters,
    completedChapters,
    hasLoaded,
    toggleChapterBookmark,
    toggleChapterComplete,
  } = useLearningState();
  const isComplete = completedChapters.has(chapterSlug);
  const isBookmarked = bookmarkedChapters.has(chapterSlug);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={!hasLoaded}
        aria-pressed={isComplete}
        onClick={() => toggleChapterComplete(chapterSlug, chapterPath)}
        className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-60 ${
          isComplete
            ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
            : "border-slate-300 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700"
        }`}
      >
        <CheckCircle2 className="h-4 w-4" />
        {isComplete ? "Lesson completed" : "Mark lesson complete"}
      </button>
      <button
        type="button"
        disabled={!hasLoaded}
        aria-pressed={isBookmarked}
        onClick={() => toggleChapterBookmark(chapterSlug)}
        className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition disabled:cursor-wait disabled:opacity-60 ${
          isBookmarked
            ? "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
            : "border-slate-300 bg-white text-slate-700 hover:border-amber-400 hover:text-amber-700"
        }`}
      >
        <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
        {isBookmarked ? "Saved lesson" : "Save lesson"}
      </button>
    </div>
  );
}

// claymorphism: applied to src\components\ChapterProgressButton.tsx
