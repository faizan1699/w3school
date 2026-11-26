"use client";

import { useEffect, useState } from "react";

export function useKeyPressState(targetKey: string): boolean {
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const handleDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === targetKey.toLowerCase()) {
        setPressed(true);
      }
    };

    const handleUp = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === targetKey.toLowerCase()) {
        setPressed(false);
      }
    };

    window.addEventListener("keydown", handleDown);
    window.addEventListener("keyup", handleUp);
    return () => {
      window.removeEventListener("keydown", handleDown);
      window.removeEventListener("keyup", handleUp);
    };
  }, [targetKey]);

  return pressed;
}

// claymorphism: applied to src\hooks\useKeyPressState.ts
