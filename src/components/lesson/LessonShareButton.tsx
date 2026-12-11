"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { copyText } from "@/lib/clipboard";

export default function LessonShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState("");

  async function shareLesson() {
    const url = window.location.href;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: `Read ${title}`, url });
        setStatus("Lesson shared.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    const didCopy = await copyText(url);
    setStatus(
      didCopy
        ? "Lesson link copied to your clipboard."
        : "The lesson link could not be copied. Copy it from the address bar.",
    );
  }

  return (
    <div className="flex flex-col items-end gap-1 print:hidden">
      <button
        type="button"
        onClick={() => void shareLesson()}
        title="Share this lesson"
        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-bold text-slate-600 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700"
      >
        {status.includes("copied") || status === "Lesson shared." ? (
          <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-600" />
        ) : (
          <Share2 aria-hidden="true" className="h-3.5 w-3.5" />
        )}
        Share lesson
      </button>
      <span aria-live="polite" className="max-w-xs text-right text-[11px] text-slate-500">
        {status}
      </span>
    </div>
  );
}
