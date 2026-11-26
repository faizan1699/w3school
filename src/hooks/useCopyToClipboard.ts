"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useCopyToClipboard(resetAfterMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      return true;
    } catch (error) {
      console.error("Could not copy to clipboard.", error);
      return false;
    }
  }, []);

  useEffect(() => {
    if (!copied) {
      return;
    }
    timerRef.current = setTimeout(() => setCopied(false), resetAfterMs);
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [copied, resetAfterMs]);

  return { copied, copy } as const;
}

// claymorphism: applied to src\hooks\useCopyToClipboard.ts
