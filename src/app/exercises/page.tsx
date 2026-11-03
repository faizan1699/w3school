import React from "react";
import Link from "next/link";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { ArrowRight, Code, CheckCircle, Sparkles } from "lucide-react";

export default function ExercisesPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#04AA6D]" />
          <span>Interactive Code Quizzes</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">
          Exercises & Quizzes
        </h1>
        <p className="text-gray-600 mt-3 text-sm sm:text-base">
          Test your programming knowledge with in-browser coding exercises, syntax checks, and instant answers across all programming languages.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {AVAILABLE_LANGUAGES.map((lang) => (
          <div
            key={lang.id}
            className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl">{lang.icon}</span>
                <span className="text-xs bg-[#04AA6D] text-white font-bold px-2.5 py-0.5 rounded">
                  Live
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{lang.name} Exercises</h2>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Test your skills in {lang.name} syntax, operators, structures, and functions.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <Link
                href={`/tutorials/${lang.slug}/${lang.defaultChapter}`}
                className="w-full bg-[#04AA6D] hover:bg-[#059862] text-white text-xs font-bold py-2.5 px-4 rounded flex items-center justify-center space-x-1.5 transition shadow-sm"
              >
                <span>Start {lang.name} Quiz »</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
