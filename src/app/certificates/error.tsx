"use client";

import Link from "next/link";

export default function Error() {
  return (
    <main role="alert" aria-live="assertive" className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold text-slate-900">
        Certificates unavailable
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        We couldn't load your certificates. Please try again.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
      >
        Back to home
      </Link>
    </main>
  );
}

// claymorphism: applied to src\app\certificates\error.tsx
