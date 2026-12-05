import type { ReactNode } from "react";

export default function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Notice.tsx
