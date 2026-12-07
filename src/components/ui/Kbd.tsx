import type { ReactNode } from "react";

export default function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex min-w-[1.75rem] items-center justify-center rounded-md border border-slate-300 border-b-2 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]">
      {children}
    </kbd>
  );
}

// claymorphism: applied to src\components\ui\Kbd.tsx
