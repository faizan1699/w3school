"use client";

import { useEffect } from "react";

export function usePageTitle(title: string | undefined) {
  useEffect(() => {
    if (!title) {
      return;
    }
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

// claymorphism: applied to src\hooks\usePageTitle.ts
