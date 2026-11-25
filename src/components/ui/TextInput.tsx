"use client";

import { useId } from "react";
import type { InputHTMLAttributes } from "react";

export default function TextInput({
  label,
  error,
  className = "",
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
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
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 transition focus:outline-none focus:ring-4 ${
          error
            ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
            : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-500/10"
        }`}
        {...rest}
      />
      {error && <p className="mt-1 text-xs font-medium text-rose-700">{error}</p>}
    </div>
  );
}

// claymorphism: applied to src\components\ui\TextInput.tsx
