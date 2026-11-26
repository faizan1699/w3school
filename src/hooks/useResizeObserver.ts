"use client";

import { useEffect, useRef, useState } from "react";

export function useResizeObserver<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new ResizeObserver(([entry]) => {
      const rect = entry?.contentRect;
      setSize({
        width: rect?.width ?? element.clientWidth,
        height: rect?.height ?? element.clientHeight,
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, size } as const;
}

// claymorphism: applied to src\hooks\useResizeObserver.ts
