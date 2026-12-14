"use client";

import Link from "next/link";

export default function Error() {
  return (
    <main role="alert" aria-live="assertive" className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold text-slate-900">Quiz unavailable</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        We couldn't load this quiz. Please try again.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
      >
        Back to home
      </Link>
      <Link
        href="/help"
        className="mt-4 text-sm font-semibold text-emerald-700 underline hover:text-emerald-800"
      >
        Visit the help center
      </Link>
    </main>
  );
}

// claymorphism: applied to src\app\quizzes\error.tsx
