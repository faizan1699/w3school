"use client";

import { useCallback, useState } from "react";

export function useForceUpdate() {
  const [, setTick] = useState(0);
  return useCallback(() => setTick((value) => value + 1), []);
}

// claymorphism: applied to src\hooks\useForceUpdate.ts
