"use client";

import { useEffect, useState } from "react";

export function useDocumentVisibility(): "visible" | "hidden" {
  const [visibility, setVisibility] = useState<"visible" | "hidden">("visible");

  useEffect(() => {
    setVisibility(document.visibilityState);

    const handleChange = () => setVisibility(document.visibilityState);
    document.addEventListener("visibilitychange", handleChange);
    return () => document.removeEventListener("visibilitychange", handleChange);
  }, []);

  return visibility;
}

// claymorphism: applied to src\hooks\useDocumentVisibility.ts
