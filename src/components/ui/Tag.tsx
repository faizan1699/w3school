"use client";

import { useState } from "react";

export default function Tag({
  label,
  onRemove,
}: {
  label: string;
  onRemove?: (label: string) => void;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
      {label}
      {onRemove && (
        <button
          type="button"
          aria-label={`Remove ${label}`}
          onClick={() => onRemove(label)}
          className="ml-0.5 rounded-full text-slate-400 transition hover:text-rose-600"
        >
          ×
        </button>
      )}
    </span>
  );
}

// claymorphism: applied to src\components\ui\Tag.tsx
