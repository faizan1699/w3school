import type { ReactNode } from "react";

export default function InfoBox({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-900">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\InfoBox.tsx
