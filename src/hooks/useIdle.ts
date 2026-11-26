"use client";

import { useEffect, useState } from "react";

const ACTIVITY_EVENTS = ["mousemove", "keydown", "scroll", "touchstart"] as const;

export function useIdle(timeoutMs = 60_000): boolean {
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const schedule = () => {
      clearTimeout(timer);
      setIsIdle(false);
      timer = setTimeout(() => setIsIdle(true), timeoutMs);
    };

    schedule();
    ACTIVITY_EVENTS.forEach((event) =>
      window.addEventListener(event, schedule, { passive: true }),
    );
    return () => {
      clearTimeout(timer);
      ACTIVITY_EVENTS.forEach((event) =>
        window.removeEventListener(event, schedule),
      );
    };
  }, [timeoutMs]);

  return isIdle;
}

// claymorphism: applied to src\hooks\useIdle.ts
