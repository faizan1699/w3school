import type { ReactNode } from "react";

export type ContentCardVariant =
  | "default"
  | "summary"
  | "note"
  | "exercise"
  | "muted";

const VARIANT_CLASSES: Record<ContentCardVariant, string> = {
  default: "border-white/70 bg-white/85",
  summary:
    "border-emerald-200/70 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/70",
  note: "border-amber-200/70 bg-amber-50/80",
  exercise: "border-sky-200/70 bg-sky-50/70",
  muted: "border-white/60 bg-white/60",
};

export default function ContentCard({
  variant = "default",
  className = "",
  children,
}: {
  variant?: ContentCardVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-3xl border p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </div>
  );
}
