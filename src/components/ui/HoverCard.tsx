"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export default function HoverCard({
  trigger,
  children,
}: {
  trigger: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {trigger}
      {open && (
        <div className="absolute left-0 top-full z-20 mt-2 min-w-[12rem] rounded-2xl border border-white/70 bg-white p-3 shadow-lg">
          {children}
        </div>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\ui\HoverCard.tsx
