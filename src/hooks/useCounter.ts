"use client";

import { useCallback, useState } from "react";

export function useCounter(initial = 0, step = 1) {
  const [count, setCount] = useState(initial);

  const increment = useCallback(() => setCount((c) => c + step), [step]);
  const decrement = useCallback(() => setCount((c) => c - step), [step]);
  const reset = useCallback(() => setCount(initial), [initial]);
  const set = useCallback((value: number) => setCount(value), []);

  return { count, increment, decrement, reset, set } as const;
}

// claymorphism: applied to src\hooks\useCounter.ts
