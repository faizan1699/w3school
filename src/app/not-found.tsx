import Link from "next/link";
import { Compass, Home, Search } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

export default function NotFound() {
  const featured = AVAILABLE_LANGUAGES.slice(0, 6);

  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:py-28">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Compass aria-hidden="true" className="h-8 w-8" />
      </span>
      <p className="mt-6 text-sm font-bold uppercase tracking-wider text-emerald-700">
        404 — Page not found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        This lesson wandered off
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 sm:text-base">
        The page you are looking for does not exist or may have been moved. Try
        one of the learning paths below, or search from the top bar.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          <Home aria-hidden="true" className="h-4 w-4" />
          Back to home
        </Link>
        <Link
          href="/exercises"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 backdrop-blur px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800"
        >
          <Search aria-hidden="true" className="h-4 w-4" />
          Browse exercises
        </Link>
      </div>

      <div className="mt-10 w-full">
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
          Popular learning paths
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {featured.map((language) => (
            <Link
              key={language.id}
              href={`/tutorials/${language.slug}/${language.defaultChapter}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
            >
              <span aria-hidden="true">{language.icon}</span>
              {language.name}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

// claymorphism: applied to src\app\not-found.tsx
