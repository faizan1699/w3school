"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export default function IconButton({
  children,
  label,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-60 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

// claymorphism: applied to src\components\ui\IconButton.tsx
