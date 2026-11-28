"use client";

import { useEffect, useState } from "react";

export function usePlatform(): string {
  const [platform, setPlatform] = useState("");

  useEffect(() => {
    setPlatform(navigator.platform || "unknown");
  }, []);

  return platform;
}

// claymorphism: applied to src\hooks\usePlatform.ts
