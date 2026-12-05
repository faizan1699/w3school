import { memo } from "react";
import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { FiGithub, FiTwitter, FiYoutube } from "react-icons/fi";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

function Footer() {
  const featuredLanguages = AVAILABLE_LANGUAGES.slice(0, 6);

  return (
    <footer className="mt-auto border-t border-white/60 bg-white/80 backdrop-blur-xl text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 text-sm font-black text-white">
                W3
              </div>
              <span className="text-base font-extrabold tracking-tight text-slate-900">
                w3schools<span className="text-emerald-600">.clone</span>
              </span>
            </div>
            <p className="max-w-xs text-xs leading-6 text-slate-500">
              Practice programming with guided tutorials, interactive quizzes,
              browser-based lesson progress, cloud reports, and verifiable certificates.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href="https://github.com/faizan1699/w3school"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <FiGithub aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <FiTwitter aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <FiYoutube aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900">
              Browse tutorials
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              {featuredLanguages.map((language) => (
                <li key={language.id}>
                  <Link
                    href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                    className="transition hover:text-emerald-700"
                  >
                    {language.name} tutorial
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/" className="transition hover:text-emerald-700">
                  View all learning paths
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900">
              Learning tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><Link href="/exercises" className="transition hover:text-emerald-700">Exercises</Link></li>
              <li><Link href="/quizzes" className="transition hover:text-emerald-700">Quizzes</Link></li>
              <li><Link href="/certificates" className="transition hover:text-emerald-700">Certificates</Link></li>
              <li><Link href="/reports" className="transition hover:text-emerald-700">Learning reports</Link></li>
              <li><Link href="/progress" className="transition hover:text-emerald-700">Learning progress</Link></li>
              <li><Link href="/bookmarks" className="transition hover:text-emerald-700">Saved lessons</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900">
              Repository
            </h4>
            <p className="mb-3 text-xs leading-6 text-slate-500">
              Explore the source code and follow project changes on GitHub.
            </p>
            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-xs font-bold text-emerald-900">
                Ready to keep learning?
              </p>
              <p className="mt-1 text-xs leading-5 text-emerald-800/80">
                Pick a learning path and track your streak today.
              </p>
              <Link
                href="/tutorials/python/python-intro"
                className="mt-3 inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
              >
                Start learning
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} W3Schools Learning Platform.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Built with Next.js & Tailwind CSS for</span>
            <Heart className="mx-1 h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            <span>Faizan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);

// claymorphism: applied to src\components\Footer.tsx
