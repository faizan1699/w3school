"use client";

import { useEffect, useState } from "react";

export function useDevicePixelRatio(): number {
  const [ratio, setRatio] = useState(1);

  useEffect(() => {
    const update = () => setRatio(window.devicePixelRatio || 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return ratio;
}

// claymorphism: applied to src\hooks\useDevicePixelRatio.ts
