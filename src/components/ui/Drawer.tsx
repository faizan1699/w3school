"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

export default function Drawer({
  open,
  onClose,
  side = "right",
  children,
}: {
  open: boolean;
  onClose: () => void;
  side?: "left" | "right";
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const sideClasses =
    side === "right"
      ? "right-0 translate-x-0"
      : "left-0 translate-x-0";

  return (
    <div className="fixed inset-0 z-[70]">
      <div
        className="absolute inset-0 bg-slate-950/50"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`absolute top-0 ${sideClasses} h-full w-80 max-w-[85vw] bg-white shadow-xl transition-transform`}
      >
        {children}
      </div>
    </div>
  );
}

// claymorphism: applied to src\components\ui\Drawer.tsx
