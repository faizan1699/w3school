"use client";

import { useCallback, useState } from "react";
import { secureRandom } from "@/lib/secure-random";

export function useSecureToken(length = 16) {
  const [token, setToken] = useState("");

  const regenerate = useCallback(() => {
    setToken(secureRandom(length));
  }, [length]);

  return { token, regenerate } as const;
}

// claymorphism: applied to src\hooks\useSecureToken.ts
