import type { ReactNode } from "react";

export default function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

// claymorphism: applied to src\components\ui\GradientText.tsx
