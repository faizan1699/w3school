"use client";

import { useId } from "react";
import type { TextareaHTMLAttributes } from "react";

export default function TextArea({
  label,
  className = "",
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
}) {
  const id = useId();

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
      >
        {label}
      </label>
      <textarea
        id={id}
        className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 transition focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
        {...rest}
      />
    </div>
  );
}

// claymorphism: applied to src\components\ui\TextArea.tsx
