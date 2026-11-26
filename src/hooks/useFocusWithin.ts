"use client";

import { useEffect, useRef, useState } from "react";

export function useFocusWithin<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const handleFocusIn = () => setIsFocusedWithin(true);
    const handleFocusOut = () => {
      requestAnimationFrame(() => {
        if (element.contains(document.activeElement)) {
          setIsFocusedWithin(true);
        } else {
          setIsFocusedWithin(false);
        }
      });
    };

    element.addEventListener("focusin", handleFocusIn);
    element.addEventListener("focusout", handleFocusOut);
    return () => {
      element.removeEventListener("focusin", handleFocusIn);
      element.removeEventListener("focusout", handleFocusOut);
    };
  }, []);

  return { ref, isFocusedWithin } as const;
}

// claymorphism: applied to src\hooks\useFocusWithin.ts
