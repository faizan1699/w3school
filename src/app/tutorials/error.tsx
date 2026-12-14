"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import ContentCard from "@/components/lesson/ContentCard";

export default function Error() {
  return (
    <main
      role="alert"
      aria-live="assertive"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-24"
    >
      <ContentCard className="w-full text-center">
        <AlertTriangle
          aria-hidden="true"
          className="mx-auto h-10 w-10 text-amber-500"
        />
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
          Tutorial unavailable
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          We couldn't load this tutorial. Please try again.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-400"
        >
          Back to home
        </Link>
        <Link
          href="/help"
          className="mt-4 text-sm font-semibold text-emerald-700 underline hover:text-emerald-800"
        >
          Visit the help center
        </Link>
      </ContentCard>
    </main>
  );
}
