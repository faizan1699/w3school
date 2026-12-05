import type { ReactNode } from "react";

export default function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

// claymorphism: applied to src\components\ui\GradientText.tsx
