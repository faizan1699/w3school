"use client";

import { useEffect, useState } from "react";

export function useCurrentTime(intervalMs = 1000): Date {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return time;
}

// claymorphism: applied to src\hooks\useCurrentTime.ts
