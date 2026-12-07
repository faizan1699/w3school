"use client";

import { useState } from "react";

export interface DropdownOption {
  value: string;
  label: string;
}

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder = "Selectâ€¦",
}: {
  options: readonly DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === value);

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition hover:border-emerald-300"
      >
        {selected?.label ?? placeholder}
        <span aria-hidden="true" className="text-slate-400">
          â–¾
        </span>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-1 min-w-[10rem] overflow-hidden rounded-2xl border border-white/70 bg-white shadow-lg">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className={`block w-full px-3 py-2 text-left text-sm transition hover:bg-emerald-50 ${
                option.value === value
                  ? "bg-emerald-50 font-semibold text-emerald-800"
                  : "text-slate-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Dropdown.tsx
