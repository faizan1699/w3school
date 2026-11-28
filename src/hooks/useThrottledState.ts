"use client";

import { useEffect, useState } from "react";

export function useThrottledState<T>(initial: T, intervalMs = 200) {
  const [value, setValue] = useState(initial);
  const [throttled, setThrottled] = useState(initial);

  useEffect(() => {
    const timer = setTimeout(() => setThrottled(value), intervalMs);
    return () => clearTimeout(timer);
  }, [value, intervalMs]);

  return { value, throttled, setValue } as const;
}

// claymorphism: applied to src\hooks\useThrottledState.ts
