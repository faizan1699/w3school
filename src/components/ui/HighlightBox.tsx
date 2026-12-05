import type { ReactNode } from "react";

export default function HighlightBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\HighlightBox.tsx
