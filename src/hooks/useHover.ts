"use client";

import { useEffect, useRef, useState } from "react";

export function useHover<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const handleEnter = () => setIsHovering(true);
    const handleLeave = () => setIsHovering(false);

    element.addEventListener("mouseenter", handleEnter);
    element.addEventListener("mouseleave", handleLeave);
    return () => {
      element.removeEventListener("mouseenter", handleEnter);
      element.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return { ref, isHovering } as const;
}

// claymorphism: applied to src\hooks\useHover.ts
