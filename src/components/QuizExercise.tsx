"use client";

import React, { useState } from "react";
import { CheckCircle, XCircle, HelpCircle, ArrowRight, Copy, RotateCcw } from "lucide-react";
import { useCopy } from "@/hooks/useCopy";

interface QuizExerciseProps {
  question: string;
  codeSnippet: string;
  correctAnswer: string;
  hint?: string;
}

export default function QuizExercise({
  question,
  codeSnippet,
  correctAnswer,
  hint,
}: QuizExerciseProps) {
  const [userAnswer, setUserAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "correct" | "incorrect">("idle");
  const [showHint, setShowHint] = useState(false);
  const { copied, copy } = useCopy();

  async function copyExercise() {
    await copy(question + "\n\n" + codeSnippet);
  }

  const resetExercise = () => {
    setUserAnswer("");
    setStatus("idle");
    setShowHint(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase()) {
      setStatus("correct");
    } else {
      setStatus("incorrect");
    }
  };

  return (
    <div className="my-8 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-6 text-white shadow-[0_30px_80px_-40px_rgba(2,6,23,0.8)] ring-1 ring-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold flex items-center space-x-2">
          <span>Test Yourself With Exercises</span>
        </h3>
        <span className="rounded-full bg-emerald-500/90 px-2.5 py-1 text-xs font-semibold text-white shadow-lg shadow-emerald-900/30">
          Exercise
        </span>
      </div>

      <p className="text-gray-300 text-sm mb-4 leading-relaxed">{question}</p>

      {/* Code Snippet Box */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4 backdrop-blur-sm font-mono text-sm text-slate-200 backdrop-blur">
          <pre className="whitespace-pre-wrap">
            {codeSnippet.split("___").map((part, index, arr) => (
              <React.Fragment key={index}>
                {part}
                {index < arr.length - 1 && (
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => {
                      setUserAnswer(e.target.value);
                      if (status !== "idle") setStatus("idle");
                    }}
                    placeholder="..."
                    className="inline-block w-28 mx-1 px-2 py-0.5 text-center rounded-xl border border-emerald-400/40 bg-slate-900/80 text-emerald-300 font-bold focus:outline-none focus:border-[#04AA6D]"
                  />
                )}
              </React.Fragment>
            ))}
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center space-x-3">
            <button
              type="submit"
              className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-900/30 transition hover:from-emerald-500 hover:to-teal-400"
            >
              Submit Answer Â»
            </button>
            <button
              type="button"
              onClick={resetExercise}
              disabled={!userAnswer && status === "idle"}
              className="inline-flex items-center gap-1 rounded-2xl border border-white/20 px-3 py-2 text-xs font-semibold text-gray-300 transition hover:border-white/40 hover:text-white disabled:cursor-default disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            {hint && (
              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="text-xs text-gray-400 hover:text-white flex items-center space-x-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? "Hide Hint" : "Need a Hint?"}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void copyExercise()}
              className="inline-flex items-center gap-1 text-xs text-gray-400 transition hover:text-white"
            >
              {copied ? (
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{copied ? "Copied" : "Copy exercise"}</span>
            </button>
          </div>

          {status === "correct" && (
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm rounded-full border border-emerald-700/60 bg-emerald-950/60 px-3 py-1.5 backdrop-blur">
              <CheckCircle className="w-4 h-4" />
              <span>Correct! Great job!</span>
            </div>
          )}

          {status === "incorrect" && (
            <div className="flex items-center space-x-2 text-red-400 font-semibold text-sm rounded-full border border-red-700/60 bg-red-950/60 px-3 py-1.5 backdrop-blur">
              <XCircle className="w-4 h-4" />
              <span>Not quite. Try again!</span>
            </div>
          )}
        </div>

        {showHint && hint && (
          <div className="rounded-3xl border border-amber-700/40 bg-amber-950/30 p-3 text-xs text-amber-200 backdrop-blur mt-2">
            <strong>Hint:</strong> {hint}
          </div>
        )}
      </form>
    </div>
  );
}

// claymorphism: applied to src\components\QuizExercise.tsx
