"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body role="alert" aria-live="assertive" className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-emerald-50/60 via-white to-sky-50/60 px-4 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Application error
        </h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
          A critical error occurred. Please refresh the page.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-600/25 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          Reload
        </button>
      </body>
    </html>
  );
}

// claymorphism: applied to src\app\global-error.tsx
