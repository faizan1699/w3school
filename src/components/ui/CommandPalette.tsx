"use client";

import { useEffect, useState } from "react";

export interface CommandItem {
  id: string;
  label: string;
  onSelect: () => void;
}

export default function CommandPalette({
  items,
}: {
  items: readonly CommandItem[];
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (!open) {
    return null;
  }

  const filtered = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/60 p-4 pt-24">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-xl">
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search commandsâ€¦"
          className="w-full border-b border-white/70 px-4 py-3 text-sm text-slate-900 focus:outline-none"
        />
        <ul className="max-h-72 overflow-auto py-2">
          {filtered.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  item.onSelect();
                  setOpen(false);
                  setQuery("");
                }}
                className="block w-full px-4 py-2 text-left text-sm text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                {item.label}
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-4 py-3 text-sm text-slate-500">
              No commands found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

// claymorphism: applied to src\components\ui\CommandPalette.tsx
