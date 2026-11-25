"use client";

import { useState } from "react";

export interface ToggleOption {
  value: string;
  label: string;
}

export default function ToggleGroup({
  options,
  value,
  onChange,
}: {
  options: readonly ToggleOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={option.value === value}
          className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
            option.value === value
              ? "bg-white text-emerald-800 shadow-sm"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// claymorphism: applied to src\components\ui\ToggleGroup.tsx
