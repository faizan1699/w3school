import type { ReactNode } from "react";

export default function CardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
      <div>
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        {description && (
          <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

// claymorphism: applied to src\components\ui\CardHeader.tsx
