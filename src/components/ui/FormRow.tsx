import type { ReactNode } from "react";

export default function FormRow({
  children,
  columns = 1,
}: {
  children: ReactNode;
  columns?: 1 | 2 | 3;
}) {
  const gridClasses = {
    1: "grid grid-cols-1",
    2: "grid grid-cols-1 gap-4 sm:grid-cols-2",
    3: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
  } as const;

  return <div className={`${gridClasses[columns]} gap-4`}>{children}</div>;
}

// claymorphism: applied to src\components\ui\FormRow.tsx
