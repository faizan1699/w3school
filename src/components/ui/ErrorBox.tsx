import type { ReactNode } from "react";

export default function ErrorBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-900">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\ErrorBox.tsx
