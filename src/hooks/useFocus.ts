"use client";

import { useEffect, useRef, useState } from "react";

export function useFocus<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    element.addEventListener("focus", handleFocus);
    element.addEventListener("blur", handleBlur);
    return () => {
      element.removeEventListener("focus", handleFocus);
      element.removeEventListener("blur", handleBlur);
    };
  }, []);

  const focus = () => ref.current?.focus();

  return { ref, isFocused, focus } as const;
}

// claymorphism: applied to src\hooks\useFocus.ts
