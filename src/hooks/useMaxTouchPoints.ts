"use client";

import { useEffect, useState } from "react";

export function useMaxTouchPoints(): number {
  const [points, setPoints] = useState(0);

  useEffect(() => {
    setPoints(navigator.maxTouchPoints || 0);
  }, []);

  return points;
}

// claymorphism: applied to src\hooks\useMaxTouchPoints.ts
