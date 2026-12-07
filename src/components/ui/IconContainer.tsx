import type { ReactNode } from "react";

export default function IconContainer({
  children,
  size = "md",
  tone = "emerald",
}: {
  children: ReactNode;
  size?: "sm" | "md" | "lg";
  tone?: "emerald" | "slate" | "amber";
}) {
  const sizes = { sm: "h-8 w-8", md: "h-10 w-10", lg: "h-12 w-12" } as const;
  const tones = {
    emerald: "bg-emerald-50 text-emerald-700",
    slate: "bg-slate-100 text-slate-700",
    amber: "bg-amber-50 text-amber-700",
  } as const;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-2xl ${sizes[size]} ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

// claymorphism: applied to src\components\ui\IconContainer.tsx
