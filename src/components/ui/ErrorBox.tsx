import type { ReactNode } from "react";

export default function ErrorBox({ children }: { children: ReactNode }) {
  return (
    <div className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-900">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\ErrorBox.tsx
