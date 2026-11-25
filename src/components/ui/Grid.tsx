import type { ReactNode } from "react";

export default function Grid({
  children,
  columns = 2,
}: {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4;
}) {
  const gridClasses = {
    1: "grid grid-cols-1",
    2: "grid grid-cols-1 gap-4 sm:grid-cols-2",
    3: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
  } as const;

  return <div className={gridClasses[columns]}>{children}</div>;
}

// claymorphism: applied to src\components\ui\Grid.tsx
