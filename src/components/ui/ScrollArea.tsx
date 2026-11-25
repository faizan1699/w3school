import type { ReactNode } from "react";

export default function ScrollArea({
  children,
  height = 240,
}: {
  children: ReactNode;
  height?: number;
}) {
  return (
    <div
      className="overflow-auto rounded-xl border border-slate-200"
      style={{ maxHeight: height }}
    >
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\ScrollArea.tsx
