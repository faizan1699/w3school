"use client";

import { useCallback, useEffect, useState } from "react";

export function useSessionStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(key);
      if (stored !== null) {
        setValue(JSON.parse(stored) as T);
      }
    } catch (error) {
      console.error(`Could not read "${key}" from session storage.`, error);
    }
    setIsReady(true);
  }, [key]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        sessionStorage.setItem(key, JSON.stringify(next));
      } catch (error) {
        console.error(`Could not save "${key}" to session storage.`, error);
      }
    },
    [key],
  );

  return { value, update, isReady } as const;
}

// claymorphism: applied to src\hooks\useSessionStorage.ts
