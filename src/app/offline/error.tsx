"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function OfflineError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 py-16">
      <div className="rounded-[1.75rem] border border-red-200/70 bg-white/85 p-10 text-center shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] backdrop-blur">
        <AlertTriangle
          aria-hidden="true"
          className="mx-auto h-10 w-10 text-red-500"
        />
        <h1 className="mt-4 text-2xl font-black text-slate-900">
          Offline page could not load
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Your browser blocked the offline cache. Try reloading the page.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700"
        >
          <RefreshCw aria-hidden="true" className="h-4 w-4" />
          Try again
        </button>
      </div>
    </main>
  );
}
