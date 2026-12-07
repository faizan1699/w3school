import type { ReactNode } from "react";

export default function InfoBox({ children }: { children: ReactNode }) {
  return (
    <div className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-900">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\InfoBox.tsx
