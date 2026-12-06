import Link from "next/link";
import { Compass } from "lucide-react";
import ContentCard from "@/components/lesson/ContentCard";

export default function NotFound() {
  return (
    <main
      role="region"
      aria-label="Tutorial not found"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-24"
    >
      <ContentCard className="w-full text-center">
        <Compass
          aria-hidden="true"
          className="mx-auto h-10 w-10 text-emerald-500"
        />
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
          Tutorial not found
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          The tutorial you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-400"
        >
          Back to home
        </Link>
      </ContentCard>
    </main>
  );
}
