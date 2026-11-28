"use client";

import { useEffect, useState } from "react";

export function useThrottledValue<T>(value: T, intervalMs = 200): T {
  const [throttled, setThrottled] = useState(value);

  useEffect(() => {
    const lastUpdate = Date.now() - (throttled === value ? intervalMs : 0);
    let timer: ReturnType<typeof setTimeout>;

    const elapsed = Date.now() - lastUpdate;
    if (elapsed >= intervalMs) {
      setThrottled(value);
    } else {
      timer = setTimeout(() => setThrottled(value), intervalMs - elapsed);
    }

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, intervalMs]);

  return throttled;
}

// claymorphism: applied to src\hooks\useThrottledValue.ts
