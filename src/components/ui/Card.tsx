import type { ReactNode } from "react";

export default function Card({
  children,
  hoverLift = false,
  className = "",
}: {
  children: ReactNode;
  hoverLift?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${
        hoverLift ? "transition hover:-translate-y-0.5 hover:shadow-md" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Card.tsx
