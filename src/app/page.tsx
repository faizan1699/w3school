import React from "react";
import Link from "next/link";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { ArrowRight, CheckCircle2, Clock, GitBranch, Terminal, Sparkles } from "lucide-react";

export default function HomePage() {
  const pythonLang = AVAILABLE_LANGUAGES.find((l) => l.slug === "python")!;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-[#282A35] text-white py-16 sm:py-20 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#1d2a35] border border-gray-700 px-3 py-1 rounded-full text-xs text-emerald-400 font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Automated Daily/Hourly Learning Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
            Learn to Code
          </h1>
          <p className="text-lg sm:text-xl text-[#FFC0C7] font-semibold">
            With the world&apos;s largest web developer site clone built with Next.js
          </p>

          <div className="pt-4 max-w-lg mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search our tutorials, e.g. Python, Variables, Functions..."
                className="w-full py-3.5 pl-6 pr-32 rounded-full text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:ring-4 focus:ring-[#04AA6D]"
              />
              <Link
                href="/tutorials/python/python-intro"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-bold px-6 rounded-full flex items-center transition"
              >
                Explore
              </Link>
            </div>
          </div>

          <p className="text-xs text-gray-400 pt-2 underline cursor-pointer hover:text-white">
            Not sure where to begin? Start with our Python Tutorial »
          </p>
        </div>
      </section>

      {/* Hero Feature 1: PYTHON (Completed Day 1) */}
      <section className="bg-[#FFF4A3] text-gray-900 py-16 px-4 border-b border-yellow-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-gray-800 uppercase tracking-widest">
              <span className="w-3 h-3 rounded-full bg-blue-600 inline-block"></span>
              <span>Day 1 Programming Language</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black">Python</h2>
            <p className="text-gray-700 text-base leading-relaxed">
              A popular general-purpose programming language. Python is easy to learn and used in web development, automation, data science, and AI.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/tutorials/python/python-intro"
                className="bg-[#04AA6D] hover:bg-[#059862] text-white font-bold px-6 py-2.5 rounded shadow transition flex items-center space-x-2"
              >
                <span>Learn Python</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tutorials/python/python-syntax"
                className="bg-[#282A35] hover:bg-[#1d2a35] text-white font-bold px-5 py-2.5 rounded shadow transition"
              >
                Python Syntax
              </Link>
            </div>
          </div>

          {/* Interactive Code Preview Box */}
          <div className="bg-[#282A35] text-white rounded-lg p-5 shadow-xl border border-gray-700">
            <div className="flex items-center justify-between pb-3 border-b border-gray-700 mb-3">
              <span className="text-xs font-bold text-gray-300">Python Example:</span>
              <span className="text-xs text-[#04AA6D] font-mono">main.py</span>
            </div>
            <div className="bg-[#15202b] p-4 rounded font-mono text-sm leading-relaxed text-gray-200">
              <p><span className="text-blue-400"># Welcome to Python on W3Schools</span></p>
              <p><span className="text-yellow-400">def</span> <span className="text-green-400">greet</span>(name):</p>
              <p className="pl-4"><span className="text-yellow-400">return</span> <span className="text-emerald-300">f&quot;Hello, &#123;name&#125;! Welcome to W3Schools!&quot;</span></p>
              <br />
              <p><span className="text-yellow-400">print</span>(greet(<span className="text-emerald-300">&quot;Learner&quot;</span>))</p>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <Link
                href="/tutorials/python/python-intro"
                className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs font-bold px-4 py-2 rounded transition"
              >
                Try it Yourself »
              </Link>
              <span className="text-xs text-gray-400">Interactive live sandbox</span>
            </div>
          </div>
        </div>
      </section>

      {/* Automation Architecture & Roadmap Section */}
      <section className="bg-white py-14 px-4 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Automated Language Expansion System
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Every day / hour, the automation engine creates the next complete programming language guide on a dedicated Git branch, runs tests, and merges into main!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-5 bg-gray-50 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-emerald-600 font-bold text-sm mb-2">
                  <CheckCircle2 className="w-5 h-5 text-[#04AA6D]" />
                  <span>Day 1 Completed</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900">Python Complete Guide</h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  16 in-depth chapters including Syntax, Variables, Data Types, Lists, Dictionaries, Loops, Functions, and OOP with interactive code playgrounds.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-xs">
                <span className="text-gray-500 font-mono">feature/python-tutorial</span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                  Merged into main
                </span>
              </div>
            </div>

            <div className="border border-yellow-200 rounded-lg p-5 bg-yellow-50/50 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-amber-600 font-bold text-sm mb-2">
                  <Clock className="w-5 h-5 text-amber-500" />
                  <span>Next in Queue (Day 2)</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900">JavaScript (ES6+) Guide</h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  Scheduled for the next automated run: Variables, Arrow Functions, DOM Manipulation, Promises, Async/Await, and Web APIs.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-yellow-200 flex items-center justify-between text-xs">
                <span className="text-gray-500 font-mono">feature/javascript-tutorial</span>
                <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">
                  Scheduled Next
                </span>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-5 bg-gray-50 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-blue-600 font-bold text-sm mb-2">
                  <GitBranch className="w-5 h-5 text-blue-500" />
                  <span>Git Workflow Automation</span>
                </div>
                <h3 className="font-bold text-lg text-gray-900">Branching & Pushing</h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  Each language is developed on a separate branch, verified through Next.js build validation, merged automatically into main, and synced with GitHub remote.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-xs">
                <span className="text-gray-500 font-mono">origin/main</span>
                <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded">
                  faizan1699/w3school
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Directory Grid */}
      <section className="bg-gray-100 py-14 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            All Programming Languages
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AVAILABLE_LANGUAGES.map((lang) => {
              const isLive = lang.status === "completed";

              return (
                <div
                  key={lang.id}
                  className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl">{lang.icon}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          isLive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {lang.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">{lang.name}</h3>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{lang.description}</p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-gray-100">
                    {isLive ? (
                      <Link
                        href={`/tutorials/${lang.slug}/${lang.defaultChapter}`}
                        className="w-full bg-[#04AA6D] hover:bg-[#059862] text-white text-xs font-bold py-2 px-3 rounded flex items-center justify-center space-x-1 transition"
                      >
                        <span>Start Learning</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      <div className="w-full bg-gray-100 text-gray-400 text-xs font-semibold py-2 px-3 rounded text-center">
                        Coming Next via Automation
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
