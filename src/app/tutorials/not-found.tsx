import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main role="region" aria-label="Tutorial not found" className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <Compass aria-hidden="true" className="h-10 w-10 text-slate-400" />
      <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
        Tutorial not found
      </h1>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        The tutorial you are looking for does not exist.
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

// claymorphism: applied to src\app\tutorials\not-found.tsx
