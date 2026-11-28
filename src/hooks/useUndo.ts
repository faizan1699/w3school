"use client";

import { useCallback, useState } from "react";

export function useUndo<T>(initial: T) {
  const [present, setPresent] = useState<T>(initial);
  const [past, setPast] = useState<T[]>([]);
  const [future, setFuture] = useState<T[]>([]);

  const set = useCallback((next: T) => {
    setPast((current) => [...current, present]);
    setPresent(next);
    setFuture([]);
  }, [present]);

  const undo = useCallback(() => {
    if (past.length === 0) {
      return;
    }
    const previous = past[past.length - 1];
    setPast((current) => current.slice(0, -1));
    setFuture((current) => [present, ...current]);
    setPresent(previous);
  }, [past, present]);

  const redo = useCallback(() => {
    if (future.length === 0) {
      return;
    }
    const next = future[0];
    setFuture((current) => current.slice(1));
    setPast((current) => [...current, present]);
    setPresent(next);
  }, [future, present]);

  return { present, set, undo, redo, canUndo: past.length > 0, canRedo: future.length > 0 } as const;
}

// claymorphism: applied to src\hooks\useUndo.ts
