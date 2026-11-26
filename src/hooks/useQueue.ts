"use client";

import { useCallback, useState } from "react";

export function useQueue<T>(initial: T[] = []) {
  const [queue, setQueue] = useState<T[]>(initial);

  const enqueue = useCallback((item: T) => setQueue((current) => [...current, item]), []);
  const dequeue = useCallback(() => {
    let removed: T | undefined;
    setQueue((current) => {
      removed = current[0];
      return current.slice(1);
    });
    return removed;
  }, []);
  const clear = useCallback(() => setQueue([]), []);

  return { queue, enqueue, dequeue, clear, size: queue.length } as const;
}

// claymorphism: applied to src\hooks\useQueue.ts
