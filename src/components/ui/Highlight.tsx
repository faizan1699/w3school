import type { ReactNode } from "react";

export default function Highlight({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-amber-100 px-1 py-0.5 text-amber-950">
      {children}
    </mark>
  );
}

// claymorphism: applied to src\components\ui\Highlight.tsx
