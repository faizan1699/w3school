import type { ReactNode } from "react";

export default function Banner({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "success" | "warning" | "danger";
}) {
  const toneClasses = {
    info: "bg-blue-50 text-blue-900 border-blue-200",
    success: "bg-emerald-50 text-emerald-900 border-emerald-200",
    warning: "bg-amber-50 text-amber-950 border-amber-200",
    danger: "bg-rose-50 text-rose-900 border-rose-200",
  } as const;

  return (
    <div
      role="status"
      className={`w-full border-b px-4 py-2.5 text-sm font-medium ${toneClasses[tone]}`}
    >
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Banner.tsx
