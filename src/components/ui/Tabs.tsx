"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export default function Tabs({ items }: { items: readonly TabItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  return (
    <div>
      <div
        role="tablist"
        className="flex flex-wrap gap-1 border-b border-slate-200"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === activeId}
            onClick={() => setActiveId(item.id)}
            className={`rounded-t-lg px-3 py-2 text-sm font-semibold transition ${
              item.id === activeId
                ? "border-b-2 border-emerald-600 text-emerald-800"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-4">
        {items.find((item) => item.id === activeId)?.content}
      </div>
    </div>
  );
}

// claymorphism: applied to src\components\ui\Tabs.tsx
