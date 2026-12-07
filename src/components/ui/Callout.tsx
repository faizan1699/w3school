import type { ReactNode } from "react";

export default function Callout({
  title,
  children,
  tone = "info",
}: {
  title: string;
  children: ReactNode;
  tone?: "info" | "warning" | "success" | "danger";
}) {
  const tones = {
    info: "border-blue-200 bg-blue-50 text-blue-900",
    warning: "border-amber-200 bg-amber-50 text-amber-950",
    success: "border-emerald-200 bg-emerald-50 text-emerald-900",
    danger: "border-rose-200 bg-rose-50 text-rose-900",
  } as const;

  return (
    <div className={`shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 rounded-2xl border p-4 text-sm leading-6 ${tones[tone]}`}>
      <p className="font-bold">{title}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

// claymorphism: applied to src\components\ui\Callout.tsx
