"use client";

import { useEffect } from "react";

export function useFavicon(href: string) {
  useEffect(() => {
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    const previous = link.href;
    link.href = href;
    return () => {
      link!.href = previous;
    };
  }, [href]);
}

// claymorphism: applied to src\hooks\useFavicon.ts
