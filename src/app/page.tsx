import React from "react";
import Link from "next/link";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { ArrowRight, CheckCircle2, Terminal, Sparkles, BookOpen, Code2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-[#282A35] text-white py-16 sm:py-20 px-4 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#1d2a35] border border-gray-700 px-3 py-1 rounded-full text-xs text-emerald-400 font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complete Multi-Language Educational Platform</span>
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
                placeholder="Search tutorials: Python, JavaScript, HTML, CSS, SQL, C++..."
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

          <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs text-gray-300">
            <span>Popular:</span>
            <Link href="/tutorials/python/python-intro" className="underline hover:text-[#04AA6D]">Python</Link>
            <span>•</span>
            <Link href="/tutorials/javascript/js-intro" className="underline hover:text-[#04AA6D]">JavaScript</Link>
            <span>•</span>
            <Link href="/tutorials/html/html-intro" className="underline hover:text-[#04AA6D]">HTML</Link>
            <span>•</span>
            <Link href="/tutorials/css/css-intro" className="underline hover:text-[#04AA6D]">CSS</Link>
            <span>•</span>
            <Link href="/tutorials/sql/sql-intro" className="underline hover:text-[#04AA6D]">SQL</Link>
          </div>
        </div>
      </section>

      {/* Featured Big Cards (W3Schools Style) */}

      {/* 1. HTML & CSS Cards */}
      <section className="bg-[#D9EEE1] text-gray-900 py-16 px-4 border-b border-emerald-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-black">HTML</h2>
            <p className="text-gray-700 text-base leading-relaxed">
              The language for building web pages. Structure your website with semantic tags, forms, tables, links, and multimedia.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/tutorials/html/html-intro"
                className="bg-[#04AA6D] hover:bg-[#059862] text-white font-bold px-6 py-2.5 rounded shadow transition flex items-center space-x-2"
              >
                <span>Learn HTML</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tutorials/html/html-forms"
                className="bg-[#282A35] hover:bg-[#1d2a35] text-white font-bold px-5 py-2.5 rounded shadow transition"
              >
                HTML Forms
              </Link>
            </div>
          </div>

          <div className="bg-[#282A35] text-white rounded-lg p-5 shadow-xl border border-gray-700 font-mono text-sm">
            <div className="flex items-center justify-between pb-3 border-b border-gray-700 mb-3 text-xs text-gray-300">
              <span>HTML Example:</span>
              <span className="text-[#04AA6D]">index.html</span>
            </div>
            <div className="bg-[#15202b] p-4 rounded text-gray-200 leading-relaxed text-xs sm:text-sm">
              <p className="text-gray-500">&lt;!DOCTYPE html&gt;</p>
              <p className="text-red-400">&lt;html&gt;</p>
              <p className="text-red-400 pl-4">&lt;body&gt;</p>
              <p className="text-red-400 pl-8">&lt;h1&gt;<span className="text-white">My First Heading</span>&lt;/h1&gt;</p>
              <p className="text-red-400 pl-8">&lt;p&gt;<span className="text-white">My first paragraph.</span>&lt;/p&gt;</p>
              <p className="text-red-400 pl-4">&lt;/body&gt;</p>
              <p className="text-red-400">&lt;/html&gt;</p>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <Link
                href="/tutorials/html/html-intro"
                className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs font-bold px-4 py-2 rounded transition"
              >
                Try it Yourself »
              </Link>
              <span className="text-xs text-gray-400">Interactive live preview</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. JavaScript Card */}
      <section className="bg-[#282A35] text-white py-16 px-4 border-b border-gray-700">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-black text-[#F7DF1E]">JavaScript</h2>
            <p className="text-gray-300 text-base leading-relaxed">
              The world&apos;s most popular programming language. Power client-side logic, create dynamic web interfaces, and master asynchronous promises and modern ES6+.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/tutorials/javascript/js-intro"
                className="bg-[#04AA6D] hover:bg-[#059862] text-white font-bold px-6 py-2.5 rounded shadow transition flex items-center space-x-2"
              >
                <span>Learn JavaScript</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tutorials/javascript/js-async"
                className="bg-[#1d2a35] hover:bg-gray-700 text-white font-bold px-5 py-2.5 rounded shadow transition border border-gray-600"
              >
                Async / Await
              </Link>
            </div>
          </div>

          <div className="bg-[#15202b] text-white rounded-lg p-5 shadow-xl border border-gray-700 font-mono text-sm">
            <div className="flex items-center justify-between pb-3 border-b border-gray-700 mb-3 text-xs text-gray-300">
              <span>JavaScript Example:</span>
              <span className="text-[#04AA6D]">script.js</span>
            </div>
            <div className="bg-[#282a35] p-4 rounded text-gray-200 leading-relaxed text-xs sm:text-sm">
              <p><span className="text-yellow-400">const</span> numbers = [1, 2, 3, 4, 5];</p>
              <p><span className="text-yellow-400">const</span> doubled = numbers.<span className="text-blue-400">map</span>(n =&gt; n * 2);</p>
              <br />
              <p><span className="text-blue-400">console</span>.<span className="text-green-400">log</span>(doubled);</p>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <Link
                href="/tutorials/javascript/js-intro"
                className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs font-bold px-4 py-2 rounded transition"
              >
                Try it Yourself »
              </Link>
              <span className="text-xs text-gray-400">Live JS Engine</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Python Card */}
      <section className="bg-[#FFF4A3] text-gray-900 py-16 px-4 border-b border-yellow-200">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-4xl sm:text-5xl font-black">Python</h2>
            <p className="text-gray-700 text-base leading-relaxed">
              A beginner-friendly general-purpose language used for web development, automation scripts, big data, machine learning, and AI.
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

          <div className="bg-[#282A35] text-white rounded-lg p-5 shadow-xl border border-gray-700 font-mono text-sm">
            <div className="flex items-center justify-between pb-3 border-b border-gray-700 mb-3 text-xs text-gray-300">
              <span>Python Example:</span>
              <span className="text-[#04AA6D]">main.py</span>
            </div>
            <div className="bg-[#15202b] p-4 rounded text-gray-200 leading-relaxed text-xs sm:text-sm">
              <p><span className="text-yellow-400">def</span> <span className="text-green-400">calculate_sum</span>(a, b):</p>
              <p className="pl-4"><span className="text-yellow-400">return</span> a + b</p>
              <br />
              <p><span className="text-yellow-400">print</span>(calculate_sum(10, 25))</p>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <Link
                href="/tutorials/python/python-intro"
                className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs font-bold px-4 py-2 rounded transition"
              >
                Try it Yourself »
              </Link>
              <span className="text-xs text-gray-400">Interactive code runner</span>
            </div>
          </div>
        </div>
      </section>

      {/* Complete All Languages Grid */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              All Supported Programming Languages
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Browse interactive tutorials, hands-on code playgrounds, and exercises for all major web and systems programming languages.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AVAILABLE_LANGUAGES.map((lang) => (
              <div
                key={lang.id}
                className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-3xl">{lang.icon}</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded uppercase">
                      Live Guide
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900">{lang.name}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{lang.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100">
                  <Link
                    href={`/tutorials/${lang.slug}/${lang.defaultChapter}`}
                    className="w-full bg-[#04AA6D] hover:bg-[#059862] text-white text-xs font-bold py-2.5 px-3 rounded flex items-center justify-center space-x-1 transition shadow-sm"
                  >
                    <span>Start {lang.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
