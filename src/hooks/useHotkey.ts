"use client";

import { useEffect } from "react";

export interface HotkeyCombo {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
}

export function useHotkey(
  combo: HotkeyCombo,
  handler: (event: KeyboardEvent) => void,
) {
  const { key, ctrl = false, shift = false, alt = false } = combo;

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      const pressedKey = event.key.toLowerCase();
      if (
        pressedKey !== key.toLowerCase() ||
        event.ctrlKey !== ctrl ||
        event.metaKey !== ctrl ||
        event.shiftKey !== shift ||
        event.altKey !== alt
      ) {
        return;
      }
      handler(event);
    };

    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [alt, ctrl, handler, key, shift]);
}

// claymorphism: applied to src\hooks\useHotkey.ts
