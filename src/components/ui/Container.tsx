import type { ReactNode } from "react";

export default function Container({
  children,
  width = "lg",
}: {
  children: ReactNode;
  width?: "sm" | "md" | "lg" | "xl";
}) {
  const widthClasses = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
  } as const;

  return (
    <div className={`mx-auto w-full px-4 sm:px-6 ${widthClasses[width]}`}>
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Container.tsx
