import type { ReactNode } from "react";

export default function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="rounded-2xl border border-white/70 bg-white p-4">
      <legend className="px-2 text-xs font-bold uppercase tracking-wider text-slate-600">
        {legend}
      </legend>
      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}

// claymorphism: applied to src\components\ui\Fieldset.tsx
