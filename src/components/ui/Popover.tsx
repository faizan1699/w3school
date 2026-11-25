"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export default function Popover({
  trigger,
  children,
}: {
  trigger: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative inline-block">
      <button type="button" onClick={() => setOpen((value) => !value)}>
        {trigger}
      </button>
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 min-w-[12rem] rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
          {children}
        </div>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Popover.tsx
