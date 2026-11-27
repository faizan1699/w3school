"use client";

import { useEffect, useState } from "react";

export function useHardwareConcurrency(): number {
  const [count, setCount] = useState(1);

  useEffect(() => {
    setCount(navigator.hardwareConcurrency || 1);
  }, []);

  return count;
}
