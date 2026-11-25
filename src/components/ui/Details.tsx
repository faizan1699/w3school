import type { ReactNode } from "react";

export default function Details({
  summary,
  children,
  open = false,
}: {
  summary: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details
      open={open}
      className="my-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-bold text-slate-800 transition hover:text-emerald-700">
        {summary}
        <span
          aria-hidden="true"
          className="text-xs text-slate-400 transition-transform open:rotate-180"
        >
          ▾
        </span>
      </summary>
      <div className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600">
        {children}
      </div>
    </details>
  );
}

// claymorphism: applied to src\components\ui\Details.tsx
