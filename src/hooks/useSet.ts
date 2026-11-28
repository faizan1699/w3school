"use client";

import { useCallback, useState } from "react";

export function useSet<T>(initial: T[] = []) {
  const [set, setSet] = useState<Set<T>>(new Set(initial));

  const add = useCallback((value: T) => {
    setSet((current) => {
      const next = new Set(current);
      next.add(value);
      return next;
    });
  }, []);

  const remove = useCallback((value: T) => {
    setSet((current) => {
      const next = new Set(current);
      next.delete(value);
      return next;
    });
  }, []);

  const toggle = useCallback((value: T) => {
    setSet((current) => {
      const next = new Set(current);
      if (next.has(value)) {
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  }, []);

  const clear = useCallback(() => setSet(new Set()), []);

  return { set, add, remove, toggle, clear, has: (value: T) => set.has(value) } as const;
}

// claymorphism: applied to src\hooks\useSet.ts
