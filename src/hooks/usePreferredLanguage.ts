"use client";

import { useEffect, useState } from "react";

export function usePreferredLanguage(): string {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    setLanguage(navigator.language || "en");
  }, []);

  return language;
}

// claymorphism: applied to src\hooks\usePreferredLanguage.ts
