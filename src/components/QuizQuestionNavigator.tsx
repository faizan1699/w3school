"use client";

import type { PublicQuizQuestion } from "@/types/quiz";

export default function QuizQuestionNavigator({
  questions,
  answers,
}: {
  questions: PublicQuizQuestion[];
  answers: Record<string, number>;
}) {
  const unanswered = questions.filter(
    (question) => answers[question.id] === undefined,
  );

  function goToQuestion(questionId: string) {
    const question = document.getElementById(`quiz-question-${questionId}`);
    if (!question) {
      return;
    }

    question.scrollIntoView({ behavior: "smooth", block: "center" });
    const firstOption = question.querySelector<HTMLInputElement>(
      'input[type="radio"]',
    );
    firstOption?.focus({ preventScroll: true });
  }

  return (
    <div className="mt-4 border-t border-slate-100 pt-4 print:hidden">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Jump to question
        </p>
        <button
          type="button"
          onClick={() => unanswered[0] && goToQuestion(unanswered[0].id)}
          disabled={unanswered.length === 0}
          className="text-[11px] font-bold text-emerald-700 transition hover:text-emerald-900 disabled:cursor-default disabled:text-slate-400"
        >
          {unanswered.length === 0
            ? "All answered"
            : "Next unanswered (" + unanswered.length + ")"}
        </button>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-1.5">
        {questions.map((question, index) => {
          const answered = answers[question.id] !== undefined;
          return (
            <button
              key={question.id}
              type="button"
              onClick={() => goToQuestion(question.id)}
              aria-label={`Go to question ${index + 1}, ${
                answered ? "answered" : "unanswered"
              }`}
              className={`h-8 rounded-lg border text-xs font-bold transition ${
                answered
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-400"
                  : "border-slate-200 bg-white text-slate-500 hover:border-slate-400 hover:text-slate-800"
              }`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-slate-500">
        Green numbers are answered.
      </p>
    </div>
  );
}
