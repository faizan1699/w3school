"use client";

import { useCallback, useState } from "react";

export function useRerender() {
  const [, setTick] = useState(0);
  const rerender = useCallback(() => setTick((value) => value + 1), []);
  return rerender;
}

// claymorphism: applied to src\hooks\useRerender.ts
