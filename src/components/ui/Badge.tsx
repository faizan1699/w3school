import type { ReactNode } from "react";

type BadgeVariant = "emerald" | "amber" | "slate" | "rose";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  emerald: "bg-emerald-50 text-emerald-800 border-emerald-100",
  amber: "bg-amber-50 text-amber-800 border-amber-100",
  slate: "bg-slate-50 text-slate-700 border-slate-200",
  rose: "bg-rose-50 text-rose-800 border-rose-100",
};

export default function Badge({
  children,
  variant = "emerald",
}: {
  children: ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] backdrop-blur ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </span>
  );
}

// claymorphism: applied to src\components\ui\Badge.tsx
