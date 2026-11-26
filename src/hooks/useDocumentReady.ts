"use client";

import { useEffect, useState } from "react";

export function useDocumentReady(): boolean {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      setIsReady(true);
      return;
    }

    const handleReady = () => setIsReady(true);
    document.addEventListener("readystatechange", handleReady);
    return () => document.removeEventListener("readystatechange", handleReady);
  }, []);

  return isReady;
}

// claymorphism: applied to src\hooks\useDocumentReady.ts
