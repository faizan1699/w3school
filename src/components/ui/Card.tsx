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
      className={`rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6 ${
        hoverLift ? "transition hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)]" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Card.tsx
