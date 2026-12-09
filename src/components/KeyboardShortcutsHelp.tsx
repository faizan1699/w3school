"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import Shortcut from "@/components/ui/Shortcut";

const SHORTCUTS = [
  { keys: ["â†", "â†’"], label: "Navigate between lessons" },
  { keys: ["Ctrl", "Shift", "L"], label: "Toggle light/dark theme" },
  { keys: ["Ctrl", "K"], label: "Focus global search" },
  { keys: ["/"], label: "Focus global search" },
  { keys: ["?"], label: "Show this shortcuts help" },
  { keys: ["Esc"], label: "Close dialogs and menus" },
];

export default function KeyboardShortcutsHelp() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "?") {
        event.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Keyboard shortcuts">
      <div className="space-y-3 rounded-3xl border border-white/60 bg-white/50 p-4 backdrop-blur">
        {SHORTCUTS.map((shortcut) => (
          <Shortcut
            key={shortcut.label}
            keys={shortcut.keys}
            label={shortcut.label}
          />
        ))}
      </div>
    </Modal>
  );
}

// claymorphism: applied to src\components\KeyboardShortcutsHelp.tsx
