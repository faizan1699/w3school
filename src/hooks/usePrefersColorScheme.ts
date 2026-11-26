"use client";

import { useEffect, useState } from "react";

export function usePrefersColorScheme(): "light" | "dark" {
  const [scheme, setScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    setScheme(media.matches ? "dark" : "light");

    const handleChange = (event: MediaQueryListEvent) => {
      setScheme(event.matches ? "dark" : "light");
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  return scheme;
}

// claymorphism: applied to src\hooks\usePrefersColorScheme.ts
