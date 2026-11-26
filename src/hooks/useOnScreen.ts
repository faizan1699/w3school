"use client";

import { useEffect, useRef, useState } from "react";

export function useOnScreen<T extends Element>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [isOnScreen, setIsOnScreen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsOnScreen(entry.isIntersecting),
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isOnScreen } as const;
}

// claymorphism: applied to src\hooks\useOnScreen.ts
