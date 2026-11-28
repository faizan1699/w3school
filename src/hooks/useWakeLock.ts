"use client";

import { useCallback, useRef, useState } from "react";

export function useWakeLock() {
  const [isActive, setIsActive] = useState(false);
  const lockRef = useRef<WakeLockSentinel | null>(null);

  const request = useCallback(async () => {
    if (!("wakeLock" in navigator)) {
      return false;
    }

    try {
      lockRef.current = await navigator.wakeLock.request("screen");
      setIsActive(true);
      lockRef.current.addEventListener("release", () => setIsActive(false));
      return true;
    } catch {
      setIsActive(false);
      return false;
    }
  }, []);

  const release = useCallback(async () => {
    if (lockRef.current) {
      await lockRef.current.release();
      lockRef.current = null;
      setIsActive(false);
    }
  }, []);

  return { isActive, request, release } as const;
}

// claymorphism: applied to src\hooks\useWakeLock.ts
