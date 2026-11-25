import type { ReactNode } from "react";

export default function PageHeader({
  badge,
  title,
  description,
  children,
}: {
  badge?: ReactNode;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-8">
      {badge && <div className="mb-4">{badge}</div>}
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
          {description}
        </p>
      )}
      {children && <div className="mt-5">{children}</div>}
    </header>
  );
}

// claymorphism: applied to src\components\ui\PageHeader.tsx
