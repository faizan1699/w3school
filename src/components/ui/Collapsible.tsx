"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export default function Collapsible({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border border-white/70 bg-white">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between px-4 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50"
      >
        {title}
        <span
          aria-hidden="true"
          className={`text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        >
          â–¾
        </span>
      </button>
      {open && (
        <div className="border-t border-slate-100 px-4 py-3 text-sm leading-6 text-slate-600">
          {children}
        </div>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Collapsible.tsx
