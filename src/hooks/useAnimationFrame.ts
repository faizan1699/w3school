"use client";

import { useEffect, useRef } from "react";

export function useAnimationFrame(callback: (time: number) => void, enabled = true) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let frame = 0;
    const loop = (time: number) => {
      callbackRef.current(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [enabled]);
}

// claymorphism: applied to src\hooks\useAnimationFrame.ts
