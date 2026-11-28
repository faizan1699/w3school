"use client";

import { useEffect, useState } from "react";

export interface MemoryInfo {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

export function useMemory(): MemoryInfo | null {
  const [info, setInfo] = useState<MemoryInfo | null>(null);

  useEffect(() => {
    const memory = (performance as Performance & {
      memory?: MemoryInfo;
    }).memory;

    if (!memory) {
      return;
    }

    setInfo({
      usedJSHeapSize: memory.usedJSHeapSize,
      totalJSHeapSize: memory.totalJSHeapSize,
      jsHeapSizeLimit: memory.jsHeapSizeLimit,
    });
  }, []);

  return info;
}

// claymorphism: applied to src\hooks\useMemory.ts
