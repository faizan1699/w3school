import type { ReactNode } from "react";

export default function EmptyState({
  icon,
  title,
  description,
  children,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      {icon && <div className="flex justify-center text-slate-400">{icon}</div>}
      <h2 className="mt-4 text-lg font-bold text-slate-900">{title}</h2>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
          {description}
        </p>
      )}
      {children && <div className="mt-5 flex justify-center">{children}</div>}
    </div>
  );
}

// claymorphism: applied to src\components\ui\EmptyState.tsx
