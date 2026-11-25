"use client";

import React, { useState } from "react";
import { CheckCircle, XCircle, HelpCircle, ArrowRight } from "lucide-react";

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userAnswer.trim().toLowerCase() === correctAnswer.trim().toLowerCase()) {
      setStatus("correct");
    } else {
      setStatus("incorrect");
    }
  };

  return (
    <div className="my-8 bg-[#282A35] text-white rounded-lg p-6 shadow-md border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold flex items-center space-x-2">
          <span>Test Yourself With Exercises</span>
        </h3>
        <span className="text-xs bg-[#04AA6D] text-white font-semibold px-2.5 py-1 rounded">
          Exercise
        </span>
      </div>

      <p className="text-gray-300 text-sm mb-4 leading-relaxed">{question}</p>

      {/* Code Snippet Box */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-[#15202b] rounded p-4 font-mono text-sm text-gray-200 border border-gray-700">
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
                    className="inline-block w-28 mx-1 px-2 py-0.5 text-center bg-[#282a35] text-[#04AA6D] border border-gray-600 rounded font-bold focus:outline-none focus:border-[#04AA6D]"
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
              className="bg-[#04AA6D] hover:bg-[#059862] text-white font-bold text-sm px-5 py-2 rounded transition shadow"
            >
              Submit Answer »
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
          </div>

          {status === "correct" && (
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm bg-emerald-950/60 px-3 py-1.5 rounded border border-emerald-800">
              <CheckCircle className="w-4 h-4" />
              <span>Correct! Great job!</span>
            </div>
          )}

          {status === "incorrect" && (
            <div className="flex items-center space-x-2 text-red-400 font-semibold text-sm bg-red-950/60 px-3 py-1.5 rounded border border-red-800">
              <XCircle className="w-4 h-4" />
              <span>Not quite. Try again!</span>
            </div>
          )}
        </div>

        {showHint && hint && (
          <div className="bg-[#1d2a35] text-amber-300 text-xs p-3 rounded border border-amber-900/50 mt-2">
            <strong>Hint:</strong> {hint}
          </div>
        )}
      </form>
    </div>
  );
}

// claymorphism: applied to src\components\QuizExercise.tsx
