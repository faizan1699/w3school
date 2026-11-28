"use client";

import { useEffect, useState } from "react";

export function useDebouncedState<T>(initial: T, delayMs = 300) {
  const [value, setValue] = useState(initial);
  const [debounced, setDebounced] = useState(initial);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return { value, debounced, setValue } as const;
}

// claymorphism: applied to src\hooks\useDebouncedState.ts
