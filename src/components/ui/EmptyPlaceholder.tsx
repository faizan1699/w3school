import type { ReactNode } from "react";

export default function EmptyPlaceholder({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
      <p className="text-sm font-bold text-slate-700">{title}</p>
      {description && (
        <p className="mt-1 max-w-md text-xs leading-5 text-slate-500">
          {description}
        </p>
      )}
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

// claymorphism: applied to src\components\ui\EmptyPlaceholder.tsx
