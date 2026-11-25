import type { ReactNode } from "react";

export default function Stack({
  children,
  gap = "md",
}: {
  children: ReactNode;
  gap?: "sm" | "md" | "lg";
}) {
  const gapClasses = { sm: "gap-2", md: "gap-4", lg: "gap-6" } as const;
  return (
    <div className={`flex flex-col ${gapClasses[gap]}`}>{children}</div>
  );
}

// claymorphism: applied to src\components\ui\Stack.tsx
