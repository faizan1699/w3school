"use client";

import { useEffect } from "react";

export function useUnmount(callback: () => void) {
  useEffect(() => {
    return () => {
      callback();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// claymorphism: applied to src\hooks\useUnmount.ts
