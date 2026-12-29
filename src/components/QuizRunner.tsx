"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Award, CheckCircle2, CircleHelp, Copy, Download, Flag, Printer, Share2 } from "lucide-react";
import { getLearnerId } from "@/lib/learner-id";
import QuizQuestionNavigator from "@/components/QuizQuestionNavigator";
import {
  clearQuizDraft,
  readQuizDraft,
  writeQuizDraft,
} from "@/lib/quiz-draft";
import type { PublicQuiz, QuizAttemptResult } from "@/types/quiz";

interface QuizRunnerProps {
  language: string;
  languageName: string;
  defaultChapter: string;
  quiz: PublicQuiz;
}

type ReviewFilter = "all" | "missed" | "flagged";

function isQuizAttemptResult(
  value: unknown,
  quiz: PublicQuiz,
): value is QuizAttemptResult {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const result = value as Record<string, unknown>;
  return (
    typeof result.attemptId === "string" &&
    typeof result.correctCount === "number" &&
    typeof result.totalQuestions === "number" &&
    typeof result.score === "number" &&
    typeof result.passed === "boolean" &&
    Array.isArray(result.review) &&
    result.review.length === quiz.questions.length &&
    result.review.every(
      (item, index) =>
        typeof item === "object" &&
        item !== null &&
        "id" in item &&
        item.id === quiz.questions[index].id &&
        "correctIndex" in item &&
        typeof item.correctIndex === "number" &&
        Number.isInteger(item.correctIndex) &&
        item.correctIndex >= 0 &&
        item.correctIndex < quiz.questions[index].options.length,
    )
  );
}

function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function readErrorMessage(value: unknown): string | null {
  if (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof value.error === "string"
  ) {
    return value.error;
  }
  return null;
}

export default function QuizRunner({
  language,
  languageName,
  defaultChapter,
  quiz,
}: QuizRunnerProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizAttemptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attemptStartedAt, setAttemptStartedAt] = useState(() => Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [draftReady, setDraftReady] = useState(false);
  const [draftStatus, setDraftStatus] = useState<string | null>(null);
  const [copiedResult, setCopiedResult] = useState(false);
  const [copiedMissed, setCopiedMissed] = useState(false);
  const [sharedResult, setSharedResult] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(
    new Set(),
  );
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");

  const answeredCount = Object.keys(answers).length;
  const answeredPercent =
    quiz.questions.length > 0
      ? Math.round((answeredCount / quiz.questions.length) * 100)
      : 0;
  const allQuestionsAnswered = answeredCount === quiz.questions.length;
  const reviewById = new Map(
    (result?.review ?? []).map((item) => [item.id, item]),
  );
  const missedQuestionCount = result
    ? quiz.questions.filter((item) => {
        const review = reviewById.get(item.id);
        return !review || answers[item.id] !== review.correctIndex;
      }).length
    : 0;
  const flaggedQuestionCount = quiz.questions.filter((item) =>
    flaggedQuestions.has(item.id),
  ).length;
  const reviewQuestions = result
    ? quiz.questions.filter((item) => {
        if (reviewFilter === "flagged") {
          return flaggedQuestions.has(item.id);
        }
        if (reviewFilter === "missed") {
          const review = reviewById.get(item.id);
          return !review || answers[item.id] !== review.correctIndex;
        }
        return true;
      })
    : quiz.questions;
  const reviewFilterOptions: {
    value: ReviewFilter;
    label: string;
    count: number;
  }[] = [
    { value: "all", label: "All", count: quiz.questions.length },
    { value: "missed", label: "Missed", count: missedQuestionCount },
    { value: "flagged", label: "Flagged", count: flaggedQuestionCount },
  ];

  useEffect(() => {
    const savedAnswers = readQuizDraft(language, quiz.questions);
    if (savedAnswers) {
      setAnswers(savedAnswers);
      setDraftStatus(
        "Saved answers were restored. Submit the quiz when you are ready.",
      );
    }
    setDraftReady(true);
  }, [language, quiz.questions]);

  useEffect(() => {
    if (!draftReady) {
      return;
    }

    if (Object.keys(answers).length === 0) {
      clearQuizDraft();
      return;
    }

    const timeoutId = window.setTimeout(() => {
      writeQuizDraft(language, answers);
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [answers, draftReady, language]);

  useEffect(() => {
    if (result) {
      setElapsedSeconds(
        Math.max(1, Math.round((Date.now() - attemptStartedAt) / 1000)),
      );
      return;
    }

    setElapsedSeconds(
      Math.floor((Date.now() - attemptStartedAt) / 1000),
    );
    const interval = window.setInterval(() => {
      setElapsedSeconds(
        Math.floor((Date.now() - attemptStartedAt) / 1000),
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, [attemptStartedAt, result]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!allQuestionsAnswered || isSubmitting) {
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/quiz-attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          learnerId: getLearnerId(),
          language,
          answers,
        }),
      });
      const payload: unknown = await response.json();

      if (!response.ok) {
        throw new Error(
          readErrorMessage(payload) ??
            "Your quiz could not be saved. Please try again.",
        );
      }
      if (!isQuizAttemptResult(payload, quiz)) {
        throw new Error("The quiz service returned an invalid result.");
      }

      setResult(payload);
      setReviewFilter("all");
      clearQuizDraft();
      setDraftStatus(null);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your quiz could not be saved. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function toggleFlag(questionId: string) {
    if (result || isSubmitting) {
      return;
    }
    setFlaggedQuestions((current) => {
      const next = new Set(current);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  }

  function clearAnswers() {
    if (result || Object.keys(answers).length === 0 || isSubmitting) {
      return;
    }
    setAnswers({});
    setFlaggedQuestions(new Set());
    setError(null);
    setDraftStatus("Answers cleared. Select your answers again when ready.");
    setAttemptStartedAt(Date.now());
    setElapsedSeconds(0);
  }

  function buildResultSummary() {
    if (!result) {
      return "";
    }
    return (
      "W3Schools " +
      languageName +
      " quiz: " +
      result.score +
      "% (" +
      result.correctCount +
      "/" +
      result.totalQuestions +
      "), " +
      (result.passed ? "passed" : "keep practicing") +
      "."
    );
  }

  async function copyResultSummary() {
    const summary = buildResultSummary();
    if (!summary) {
      return;
    }
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedResult(true);
      window.setTimeout(() => setCopiedResult(false), 2000);
    } catch {
      setCopiedResult(false);
    }
  }

  async function copyMissedQuestions() {
    if (!result) {
      return;
    }
    const lines: string[] = [];
    for (const question of quiz.questions) {
      const answer = result.review.find((item) => item.id === question.id);
      if (!answer || answers[question.id] === answer.correctIndex) {
        continue;
      }
      const selected = answers[question.id];
      const selectedLabel =
        typeof selected === "number"
          ? question.options[selected] ?? "Not answered"
          : "Not answered";
      lines.push(
        lines.length +
          1 +
          ". " +
          question.question +
          "\nYour answer: " +
          selectedLabel +
          "\nCorrect answer: " +
          question.options[answer.correctIndex],
      );
    }
    if (lines.length === 0) {
      return;
    }
    const text =
      "W3Schools " +
      languageName +
      " quiz: " +
      lines.length +
      " missed question" +
      (lines.length === 1 ? "" : "s") +
      "\n\n" +
      lines.join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMissed(true);
      window.setTimeout(() => setCopiedMissed(false), 2000);
    } catch {
      setCopiedMissed(false);
    }
  }

  async function shareResult() {
    const summary = buildResultSummary();
    if (!summary) {
      return;
    }
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "W3Schools " + languageName + " quiz result",
          text: summary,
        });
        setSharedResult(true);
        window.setTimeout(() => setSharedResult(false), 2000);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedResult(true);
      window.setTimeout(() => setCopiedResult(false), 2000);
    } catch {
      setCopiedResult(false);
    }
  }

  function downloadResult() {
    const summary = buildResultSummary();
    if (!summary) {
      return;
    }
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "w3school-" + language + "-quiz-result.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  function reviewFirstMissed() {
    if (!result) {
      return;
    }
    const firstMissed = quiz.questions.find((question) => {
      const review = result.review.find((item) => item.id === question.id);
      return review && answers[question.id] !== review.correctIndex;
    });
    if (!firstMissed) {
      return;
    }
    const target = document.getElementById(`quiz-question-${firstMissed.id}`);
    if (!target) {
      return;
    }
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.focus({ preventScroll: true });
  }

  function retryQuiz() {
    setCopiedResult(false);
    setSharedResult(false);
    setAnswers({});
    setFlaggedQuestions(new Set());
    setResult(null);
    setReviewFilter("all");
    setError(null);
    setAttemptStartedAt(Date.now());
    setElapsedSeconds(0);
    setDraftStatus(null);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
        aria-describedby="quiz-instructions"
        aria-busy={isSubmitting}
      >
        <p id="quiz-instructions" className="sr-only">
          Select one answer for each question, then submit your quiz. A score of
          75 percent is required to pass.
        </p>
        {result ? (
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-3 print:hidden">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Review questions
              </p>
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter quiz review questions"
              >
                {reviewFilterOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={reviewFilter === option.value}
                    disabled={option.value !== "all" && option.count === 0}
                    onClick={() => setReviewFilter(option.value)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                      reviewFilter === option.value
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-700"
                    }`}
                  >
                    {option.label}
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                        reviewFilter === option.value
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {option.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <p
              role="status"
              aria-live="polite"
              className="mt-2 text-xs font-semibold text-slate-500"
            >
              Showing {reviewQuestions.length} of {quiz.questions.length}{" "}
              question{quiz.questions.length === 1 ? "" : "s"}.
            </p>
          </div>
        ) : null}
        {reviewQuestions.map((item) => {
          const index = quiz.questions.findIndex(
            (question) => question.id === item.id,
          );
          const correctIndex = reviewById.get(item.id)?.correctIndex;
          const answeredCorrectly =
            correctIndex !== undefined && answers[item.id] === correctIndex;
          const isFlagged = flaggedQuestions.has(item.id);

          return (
            <fieldset
              key={item.id}
              id={`quiz-question-${item.id}`}
              tabIndex={-1}
              className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:p-6"
              disabled={Boolean(result) || isSubmitting}
            >
            <legend className="sr-only">Question {index + 1}</legend>
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-700">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="font-bold leading-6 text-slate-900">
                    {item.question}
                  </h2>
                  {!result ? (
                    <button
                      type="button"
                      onClick={() => toggleFlag(item.id)}
                      aria-pressed={isFlagged}
                      title={
                        isFlagged
                          ? "Remove review flag"
                          : "Flag this question for review"
                      }
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                        isFlagged
                          ? "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100"
                          : "border-slate-200 bg-white text-slate-500 hover:border-amber-300 hover:text-amber-700"
                      }`}
                    >
                      <Flag
                        aria-hidden="true"
                        className={`h-3 w-3 ${isFlagged ? "fill-current" : ""}`}
                      />
                      {isFlagged ? "Flagged" : "Flag for review"}
                    </button>
                  ) : isFlagged ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                      <Flag
                        aria-hidden="true"
                        className="h-3 w-3 fill-current"
                      />
                      Flagged
                    </span>
                  ) : null}
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.options.map((option, optionIndex) => {
                    const selected = answers[item.id] === optionIndex;
                    const isCorrectAnswer = correctIndex === optionIndex;
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3 text-sm transition ${
                          result && isCorrectAnswer
                            ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                            : result && selected
                              ? "border-red-300 bg-red-50 text-red-900"
                              : selected
                                ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                                : "border-white/70 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name={item.id}
                          value={optionIndex}
                          checked={selected}
                          onChange={() => {
                            setAnswers((current) => ({
                              ...current,
                              [item.id]: optionIndex,
                            }));
                            setDraftStatus(null);
                          }}
                          className="mt-0.5 accent-[#04AA6D]"
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
                {result && (
                  <p
                    className={`mt-3 text-sm font-semibold ${
                      answeredCorrectly ? "text-emerald-700" : "text-amber-800"
                    }`}
                  >
                    {answeredCorrectly
                      ? "Correct"
                      : `Correct answer: ${
                          item.options[correctIndex ?? 0]
                        }`}
                  </p>
                )}
              </div>
            </div>
            </fieldset>
          );
        })}

        <div className="rounded-2xl border border-slate-200 bg-white/80 p-4">
          <div className="flex items-center justify-between gap-3 text-sm font-semibold text-slate-700">
            <span>Questions answered</span>
            <span className="tabular-nums text-emerald-700">
              {answeredCount} / {quiz.questions.length} ({answeredPercent}%)
            </span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Quiz questions answered"
            aria-valuemin={0}
            aria-valuemax={quiz.questions.length}
            aria-valuenow={answeredCount}
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{
                width: `${(answeredCount / quiz.questions.length) * 100}%`,
              }}
            />
          </div>
          <p className={`mt-2 text-xs font-semibold ${answeredCount === quiz.questions.length ? "text-emerald-700" : "text-amber-700"}`}>
            {answeredCount === quiz.questions.length
              ? "All questions answered."
              : `${quiz.questions.length - answeredCount} question${quiz.questions.length - answeredCount === 1 ? "" : "s"} still unanswered.`}
          </p>
          <p className="sr-only" role="status" aria-live="polite">
            {answeredCount} of {quiz.questions.length} questions answered.
          </p>
          {!result ? (
            <button
              type="button"
              onClick={clearAnswers}
              disabled={answeredCount === 0 || isSubmitting}
              className="mt-3 text-xs font-bold text-slate-500 underline-offset-2 transition hover:text-red-700 hover:underline disabled:cursor-default disabled:no-underline disabled:opacity-50"
            >
              Clear all answers
            </button>
          ) : null}
        </div>

        {draftStatus && (
          <p
            role="status"
            className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-medium text-sky-800"
          >
            {draftStatus}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
          >
            {error}
          </p>
        )}

        {result ? (
          <section
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className={`rounded-3xl border p-5 sm:p-6 ${
              result.passed
                ? "border-emerald-200 bg-emerald-50"
                : "border-amber-200 bg-amber-50"
            }`}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className={`mt-0.5 h-5 w-5 shrink-0 ${
                  result.passed ? "text-emerald-700" : "text-amber-700"
                }`}
              />
              <div className="flex-1">
                <h2 className="font-bold text-slate-900">
                  {result.passed ? "You passed!" : "Keep practicing"}
                </h2>
                <p className="mt-1 text-sm text-slate-700">
                  You answered {result.correctCount} of {result.totalQuestions}{" "}
                  correctly and scored {result.score}%.
                  {result.passed
                    ? " Your result has been saved."
                    : " A score of 75% is needed to pass."}
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-600">
                  Completed in {formatDuration(elapsedSeconds)}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {result.passed && (
                    <Link
                      href={`/certificates?attemptId=${encodeURIComponent(result.attemptId)}`}
                      className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 shadow-lg shadow-slate-900/20 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#04AA6D]"
                    >
                      <Award className="h-4 w-4" />
                      Get your certificate
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => void copyResultSummary()}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
                  >
                    <Copy className="h-4 w-4" />
                    {copiedResult ? "Result copied" : "Copy result"}
                  </button>
                  {result.correctCount < result.totalQuestions ? (
                    <>
                      <button
                        type="button"
                        onClick={reviewFirstMissed}
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
                      >
                        <CircleHelp className="h-4 w-4" />
                        Review first missed
                      </button>
                      <button
                        type="button"
                        onClick={() => void copyMissedQuestions()}
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
                      >
                        <Copy className="h-4 w-4" />
                        {copiedMissed ? "Missed copied" : "Copy missed questions"}
                      </button>
                    </>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => void shareResult()}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
                  >
                    <Share2 className="h-4 w-4" />
                    {sharedResult ? "Result shared" : "Share result"}
                  </button>
                  <button
                    type="button"
                    onClick={downloadResult}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
                  >
                    <Download className="h-4 w-4" />
                    Download result
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
                  >
                    <Printer className="h-4 w-4" />
                    Print result
                  </button>
                  <button
                    type="button"
                    onClick={retryQuiz}
                    className="rounded-2xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-slate-400"
                  >
                    Try again
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <button
            type="submit"
            disabled={!allQuestionsAnswered || isSubmitting}
            aria-busy={isSubmitting}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#04AA6D] px-5 py-3 text-sm font-bold text-white shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] transition hover:bg-[#059862] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Saving your result..." : "Submit quiz"}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </form>

      <aside className="h-fit rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur lg:sticky lg:top-28">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
          <CircleHelp className="h-5 w-5" />
        </div>
        <h2 className="mt-4 font-bold text-slate-900">About this quiz</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Answer {quiz.questions.length} questions about {languageName}. Your
          result is checked on the server and linked to this browser&apos;s
          anonymous learning ID.
        </p>
        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Passing score
          </p>
          <p className="mt-1 text-2xl font-black text-slate-900">75%</p>
        </div>
        <div className="mt-4 border-t border-slate-100 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Time elapsed
          </p>
          <p className="mt-1 text-2xl font-black tabular-nums text-slate-900">
            {formatDuration(elapsedSeconds)}
          </p>
        </div>
        <QuizQuestionNavigator
          questions={reviewQuestions}
          answers={answers}
          flaggedQuestions={flaggedQuestions}
        />
        <Link
          href={`/tutorials/${language}/${defaultChapter}`}
          className="mt-4 inline-flex text-sm font-bold text-emerald-700 hover:text-emerald-800"
        >
          Review {languageName} lessons
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </aside>
    </div>
  );
}

// claymorphism: applied to src\components\QuizRunner.tsx
