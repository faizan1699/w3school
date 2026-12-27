"use client";

import { useEffect, useState } from "react";
import { MessageSquareHeart, RotateCcw, ThumbsDown, ThumbsUp } from "lucide-react";

type FeedbackValue = "helpful" | "not-helpful";

interface StoredFeedback {
  value: FeedbackValue;
  submittedAt: string;
}

function isStoredFeedback(value: unknown): value is StoredFeedback {
  return (
    typeof value === "object" &&
    value !== null &&
    "value" in value &&
    (value.value === "helpful" || value.value === "not-helpful") &&
    "submittedAt" in value &&
    typeof value.submittedAt === "string"
  );
}

export default function LessonFeedback({ chapterPath }: { chapterPath: string }) {
  const storageKey = `w3school.lesson-feedback.${chapterPath}`;
  const [feedback, setFeedback] = useState<FeedbackValue | null>(null);
  const [status, setStatus] = useState("Your feedback stays in this browser.");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isStoredFeedback(parsed)) {
          setFeedback(parsed.value);
          setStatus("Thanks for rating this lesson.");
        }
      }
    } catch (error) {
      console.error("Could not load lesson feedback.", error);
    } finally {
      setReady(true);
    }
  }, [storageKey]);

  function saveFeedback(value: FeedbackValue) {
    setFeedback(value);
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ value, submittedAt: new Date().toISOString() }),
      );
      setStatus(
        value === "helpful"
          ? "Thanks! We are glad this lesson helped."
          : "Thanks for the feedback. Your rating was saved.",
      );
    } catch (error) {
      console.error("Could not save lesson feedback.", error);
      setStatus("Feedback could not be saved in this browser.");
    }
  }

  function clearFeedback() {
    try {
      localStorage.removeItem(storageKey);
      setFeedback(null);
      setStatus("Feedback cleared. Choose a rating anytime.");
    } catch (error) {
      console.error("Could not clear lesson feedback.", error);
      setStatus("Feedback could not be cleared in this browser.");
    }
  }

  return (
    <section
      aria-labelledby="lesson-feedback-heading"
      className="rounded-3xl border border-white/70 bg-white/60 p-4 shadow-[0_18px_44px_-30px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5 backdrop-blur print:hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <MessageSquareHeart
            aria-hidden="true"
            className="h-4 w-4 text-emerald-600"
          />
          <h2 id="lesson-feedback-heading" className="font-bold text-slate-900">
            Was this lesson helpful?
          </h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Lesson rating">
          <button
            type="button"
            disabled={!ready}
            aria-pressed={feedback === "helpful"}
            onClick={() => saveFeedback("helpful")}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
              feedback === "helpful"
                ? "border-emerald-600 bg-emerald-600 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700"
            }`}
          >
            <ThumbsUp aria-hidden="true" className="h-3.5 w-3.5" />
            Yes
          </button>
          <button
            type="button"
            disabled={!ready}
            aria-pressed={feedback === "not-helpful"}
            onClick={() => saveFeedback("not-helpful")}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
              feedback === "not-helpful"
                ? "border-slate-700 bg-slate-700 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
            }`}
          >
            <ThumbsDown aria-hidden="true" className="h-3.5 w-3.5" />
            Not yet
          </button>
          {feedback ? (
            <button
              type="button"
              disabled={!ready}
              onClick={clearFeedback}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-500 transition hover:border-slate-300 hover:text-slate-700 disabled:opacity-50"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              Clear
            </button>
          ) : null}
        </div>
      </div>
      <p aria-live="polite" className="mt-2 text-xs text-slate-500">
        {status}
      </p>
    </section>
  );
}
