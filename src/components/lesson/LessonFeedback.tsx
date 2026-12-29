"use client";

import { useEffect, useState } from "react";
import { MessageSquareHeart, RotateCcw, Save, ThumbsDown, ThumbsUp } from "lucide-react";

type FeedbackValue = "helpful" | "not-helpful";
const COMMENT_LIMIT = 500;

interface StoredFeedback {
  value: FeedbackValue;
  submittedAt: string;
  comment?: string;
}

function isStoredFeedback(value: unknown): value is StoredFeedback {
  return (
    typeof value === "object" &&
    value !== null &&
    "value" in value &&
    (value.value === "helpful" || value.value === "not-helpful") &&
    "submittedAt" in value &&
    typeof value.submittedAt === "string" &&
    (!("comment" in value) || typeof value.comment === "string")
  );
}

export default function LessonFeedback({ chapterPath }: { chapterPath: string }) {
  const storageKey = `w3school.lesson-feedback.${chapterPath}`;
  const [feedback, setFeedback] = useState<FeedbackValue | null>(null);
  const [comment, setComment] = useState("");
  const [savedComment, setSavedComment] = useState("");
  const [status, setStatus] = useState("Your feedback stays in this browser.");
  const [ready, setReady] = useState(false);
  const hasUnsavedComment =
    feedback !== null && comment.trim() !== savedComment;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isStoredFeedback(parsed)) {
          const savedNote = parsed.comment ?? "";
          setFeedback(parsed.value);
          setComment(savedNote);
          setSavedComment(savedNote);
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
    const normalizedComment = comment.trim();
    setFeedback(value);
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          value,
          submittedAt: new Date().toISOString(),
          comment: normalizedComment,
        }),
      );
      setComment(normalizedComment);
      setSavedComment(normalizedComment);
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

  function saveComment() {
    if (!feedback) {
      return;
    }
    const normalizedComment = comment.trim();
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          value: feedback,
          submittedAt: new Date().toISOString(),
          comment: normalizedComment,
        }),
      );
      setComment(normalizedComment);
      setSavedComment(normalizedComment);
      setStatus(
        normalizedComment
          ? "Feedback note saved in this browser."
          : "Feedback note cleared.",
      );
    } catch (error) {
      console.error("Could not save lesson feedback note.", error);
      setStatus("Feedback note could not be saved in this browser.");
    }
  }

  function clearFeedback() {
    try {
      localStorage.removeItem(storageKey);
      setFeedback(null);
      setComment("");
      setSavedComment("");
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
      {feedback ? (
        <div className="mt-3 border-t border-slate-100 pt-3">
          <label
            htmlFor="lesson-feedback-comment"
            className="text-xs font-bold text-slate-700"
          >
            Add a private note (optional)
          </label>
          <textarea
            id="lesson-feedback-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            maxLength={COMMENT_LIMIT}
            rows={2}
            placeholder="What was clear or confusing? This note stays in your browser."
            className="mt-1.5 w-full resize-y rounded-2xl border border-slate-200 bg-white/85 p-3 text-sm leading-6 text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-slate-500">
              {comment.length}/{COMMENT_LIMIT} characters
              {hasUnsavedComment ? " - unsaved changes" : " - saved locally"}
            </p>
            <button
              type="button"
              onClick={saveComment}
              disabled={!hasUnsavedComment}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-default disabled:opacity-50"
            >
              <Save aria-hidden="true" className="h-3.5 w-3.5" />
              Save note
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
