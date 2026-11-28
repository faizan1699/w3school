"use client";

import { useCallback, useState } from "react";

export function useStack<T>(initial: T[] = []) {
  const [stack, setStack] = useState<T[]>(initial);

  const push = useCallback((item: T) => setStack((current) => [...current, item]), []);
  const pop = useCallback(() => {
    let removed: T | undefined;
    setStack((current) => {
      removed = current[current.length - 1];
      return current.slice(0, -1);
    });
    return removed;
  }, []);
  const clear = useCallback(() => setStack([]), []);

  return { stack, push, pop, clear, size: stack.length } as const;
}

// claymorphism: applied to src\hooks\useStack.ts
