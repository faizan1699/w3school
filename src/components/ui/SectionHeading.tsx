import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6">
      {eyebrow && (
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\SectionHeading.tsx
