"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export default function Accordion({
  items,
  allowMultiple = false,
}: {
  items: readonly AccordionItem[];
  allowMultiple?: boolean;
}) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setOpenIds((current) => {
      const next = new Set(allowMultiple ? current : []);
      if (current.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-white/70 bg-white">
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-slate-800 transition hover:bg-slate-50"
            >
              {item.title}
              <span
                aria-hidden="true"
                className={`text-slate-400 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                â–¾
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-slate-100 px-4 py-3 text-sm leading-6 text-slate-600">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Accordion.tsx
