import { memo } from "react";
import React from "react";
import Link from "next/link";
import { Heart, Mail } from "lucide-react";
import GitHubIcon from "@/components/icons/GitHubIcon";
import { AUTHOR } from "@/data/author";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

function Footer() {
  const featuredLanguages = AVAILABLE_LANGUAGES.slice(0, 6);

  return (
    <footer className="mt-auto border-t border-white/60 bg-white/80 backdrop-blur-xl text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 text-sm font-black text-white">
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
                href={AUTHOR.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${AUTHOR.name} on GitHub`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/70 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${AUTHOR.email}`}
                aria-label={`Email ${AUTHOR.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/70 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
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
              <li><Link href="/courses" className="transition hover:text-emerald-700">Student hub &amp; courses</Link></li>
              <li><Link href="/exercises" className="transition hover:text-emerald-700">Exercises</Link></li>
              <li><Link href="/quizzes" className="transition hover:text-emerald-700">Quizzes</Link></li>
              <li><Link href="/certificates" className="transition hover:text-emerald-700">Certificates</Link></li>
              <li><Link href="/reports" className="transition hover:text-emerald-700">Learning reports</Link></li>
              <li><Link href="/progress" className="transition hover:text-emerald-700">Learning progress</Link></li>
              <li><Link href="/bookmarks" className="transition hover:text-emerald-700">Saved lessons</Link></li>
              <li><Link href="/help" className="transition hover:text-emerald-700">Help center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-900">
              Repository
            </h4>
            <p className="mb-3 text-xs leading-6 text-slate-500">
              Created by {AUTHOR.name}. Explore the source code, report issues,
              and follow project changes on GitHub.
            </p>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-xs font-bold text-emerald-900">
                Ready to keep learning?
              </p>
              <p className="mt-1 text-xs leading-5 text-emerald-800/80">
                Pick a learning path and track your streak today.
              </p>
              <Link
                href="/courses"
                className="mt-3 inline-flex items-center gap-1.5 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700"
              >
                Open the student hub
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} W3Schools Learning Platform.</p>
          <p className="flex flex-wrap items-center justify-center gap-1.5">
            <span>Built with Next.js &amp; Tailwind CSS by</span>
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            <a
              href={AUTHOR.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-700 hover:underline"
            >
              {AUTHOR.name}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${AUTHOR.email}`}
              className="text-slate-500 hover:text-emerald-700 hover:underline"
            >
              {AUTHOR.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);

// claymorphism: applied to src\components\Footer.tsx
