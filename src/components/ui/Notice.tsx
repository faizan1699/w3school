import type { ReactNode } from "react";

export default function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Notice.tsx
