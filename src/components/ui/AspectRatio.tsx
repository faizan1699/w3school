import type { ReactNode } from "react";

export default function AspectRatio({
  ratio = 16 / 9,
  children,
}: {
  ratio?: number;
  children: ReactNode;
}) {
  return (
    <div className="relative w-full" style={{ aspectRatio: String(ratio) }}>
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\AspectRatio.tsx
