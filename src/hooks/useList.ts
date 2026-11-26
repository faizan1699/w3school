"use client";

import { useCallback, useState } from "react";

export function useList<T>(initial: T[] = []) {
  const [items, setItems] = useState<T[]>(initial);

  const push = useCallback((item: T) => setItems((current) => [...current, item]), []);
  const removeAt = useCallback(
    (index: number) => setItems((current) => current.filter((_, i) => i !== index)),
    [],
  );
  const clear = useCallback(() => setItems([]), []);
  const update = useCallback((next: T[]) => setItems(next), []);

  return { items, push, removeAt, clear, update, setItems } as const;
}

// claymorphism: applied to src\hooks\useList.ts
