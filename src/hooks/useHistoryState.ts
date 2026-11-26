"use client";

import { useCallback, useRef, useState } from "react";

const HISTORY_LIMIT = 50;

export function useHistoryState<T>(initial: T) {
  const [state, setState] = useState<T>(initial);
  const historyRef = useRef<T[]>([]);
  const [canUndo, setCanUndo] = useState(false);

  const set = useCallback(
    (next: T) => {
      setState((current) => {
        historyRef.current = [...historyRef.current, current].slice(
          -HISTORY_LIMIT,
        );
        setCanUndo(true);
        return next;
      });
    },
    [],
  );

  const undo = useCallback(() => {
    const previous = historyRef.current.pop();
    if (previous === undefined) {
      return;
    }
    setState(previous);
    setCanUndo(historyRef.current.length > 0);
  }, []);

  return { state, set, undo, canUndo } as const;
}

// claymorphism: applied to src\hooks\useHistoryState.ts
