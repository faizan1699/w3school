"use client";

import { useEffect, useState } from "react";

export function useUserAgent(): string {
  const [userAgent, setUserAgent] = useState("");

  useEffect(() => {
    setUserAgent(navigator.userAgent || "");
  }, []);

  return userAgent;
}

// claymorphism: applied to src\hooks\useUserAgent.ts
