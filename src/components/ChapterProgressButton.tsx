"use client";

import { useState } from "react";
import { Bookmark, CheckCircle2, Link2, Printer, Share2 } from "lucide-react";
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
  const [copiedLink, setCopiedLink] = useState(false);
  const [sharedLesson, setSharedLesson] = useState(false);
  const isComplete = completedChapters.has(chapterSlug);
  const isBookmarked = bookmarkedChapters.has(chapterSlug);

  async function copyLessonLink() {
    const url = window.location.origin + "/tutorials/" + chapterPath;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  }

  async function shareLesson() {
    const url = window.location.origin + "/tutorials/" + chapterPath;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: document.title || "Lesson",
          text: "Study this lesson:",
          url,
        });
        setSharedLesson(true);
        window.setTimeout(() => setSharedLesson(false), 2000);
      } catch {
        setSharedLesson(false);
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={!hasLoaded}
        aria-pressed={isComplete}
        onClick={() => toggleChapterComplete(chapterSlug, chapterPath)}
        className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold shadow-[0_10px_24px_-16px_rgba(15,23,42,0.3)] transition disabled:cursor-wait disabled:opacity-60 ${
          isComplete
            ? "border-emerald-200/80 bg-emerald-50/80 text-emerald-800 backdrop-blur hover:bg-emerald-100"
            : "border-white/70 bg-white/80 text-slate-700 backdrop-blur hover:border-emerald-400 hover:text-emerald-700"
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
        className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-semibold shadow-[0_10px_24px_-16px_rgba(15,23,42,0.3)] transition disabled:cursor-wait disabled:opacity-60 ${
          isBookmarked
            ? "border-amber-200/80 bg-amber-50/80 text-amber-800 backdrop-blur hover:bg-amber-100"
            : "border-white/70 bg-white/80 text-slate-700 backdrop-blur hover:border-amber-400 hover:text-amber-700"
        }`}
      >
        <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
        {isBookmarked ? "Saved lesson" : "Save lesson"}
      </button>
      <button
        type="button"
        onClick={() => void copyLessonLink()}
        className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_10px_24px_-16px_rgba(15,23,42,0.3)] backdrop-blur transition hover:border-emerald-400 hover:text-emerald-700"
      >
        <Link2 className="h-4 w-4" />
        {copiedLink ? "Link copied" : "Copy link"}
      </button>
      <button
        type="button"
        onClick={() => void shareLesson()}
        className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_10px_24px_-16px_rgba(15,23,42,0.3)] backdrop-blur transition hover:border-emerald-400 hover:text-emerald-700"
      >
        <Share2 className="h-4 w-4" />
        {sharedLesson ? "Shared" : "Share"}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-[0_10px_24px_-16px_rgba(15,23,42,0.3)] backdrop-blur transition hover:border-emerald-400 hover:text-emerald-700"
      >
        <Printer className="h-4 w-4" />
        Print lesson
      </button>
    </div>
  );
}

// claymorphism: applied to src\components\ChapterProgressButton.tsx
