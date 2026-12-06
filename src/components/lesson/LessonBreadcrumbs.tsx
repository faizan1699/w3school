import Link from "next/link";
import { Home } from "lucide-react";

export default function LessonBreadcrumbs({
  languageName,
  chapterTitle,
}: {
  languageName: string;
  chapterTitle: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500"
    >
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/70 px-2.5 py-1 text-slate-600 shadow-sm backdrop-blur transition hover:text-emerald-700"
      >
        <Home aria-hidden="true" className="h-3.5 w-3.5" />
        Home
      </Link>
      <span aria-hidden="true">/</span>
      <span className="capitalize">{languageName}</span>
      <span aria-hidden="true">/</span>
      <span className="font-semibold text-slate-900">{chapterTitle}</span>
    </nav>
  );
}
