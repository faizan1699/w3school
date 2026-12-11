"use client";

import { Printer } from "lucide-react";

export default function LessonPrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      title="Print this lesson or save it as a PDF"
      className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-3 py-2 text-xs font-bold text-slate-600 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700 print:hidden"
    >
      <Printer aria-hidden="true" className="h-3.5 w-3.5" />
      Print lesson
    </button>
  );
}
