"use client";

import type { ReactNode } from "react";

export default function Radio({
  checked,
  onChange,
  label,
  name,
}: {
  checked: boolean;
  onChange: () => void;
  label: ReactNode;
  name?: string;
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 border-slate-300 text-emerald-600 focus:ring-2 focus:ring-emerald-500/30 focus:ring-offset-0"
      />
      {label}
    </label>
  );
}

// claymorphism: applied to src\components\ui\Radio.tsx
