import React from "react";
import Link from "next/link";
import { Code, CheckCircle, ArrowRight } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

export default function ExercisesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          W3Schools Exercises & Quizzes
        </h1>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          Test your coding skills with practice exercises across all supported languages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FFF4A3] p-6 rounded-lg border border-yellow-300 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-800 uppercase mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
              <span>Available Now</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Python Exercises</h2>
            <p className="text-sm text-gray-700 mt-2">
              Practice syntax, variables, lists, dictionaries, conditionals, loops, functions, and classes with live interactive fill-in tests.
            </p>
          </div>
          <Link
            href="/tutorials/python/python-intro"
            className="mt-6 inline-flex items-center space-x-2 bg-[#04AA6D] hover:bg-[#059862] text-white text-sm font-bold px-5 py-2.5 rounded transition self-start"
          >
            <span>Start Python Exercises</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between opacity-80">
          <div>
            <div className="text-xs font-bold text-gray-500 uppercase mb-2">
              Coming in Automated Pipeline
            </div>
            <h2 className="text-2xl font-bold text-gray-800">JavaScript Exercises</h2>
            <p className="text-sm text-gray-600 mt-2">
              Scheduled for Day 2: Functions, Objects, Arrays, DOM manipulation, and asynchronous programming challenges.
            </p>
          </div>
          <span className="mt-6 text-xs text-gray-500 font-semibold">
            Queued for next build
          </span>
        </div>
      </div>
    </div>
  );
}
