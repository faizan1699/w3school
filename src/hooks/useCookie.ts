"use client";

import { useCallback, useEffect, useState } from "react";

function readCookie(name: string): string | null {
  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : null;
}

export function useCookie(name: string) {
  const [value, setValue] = useState<string | null>(null);

  useEffect(() => {
    setValue(readCookie(name));
  }, [name]);

  const setCookie = useCallback(
    (next: string, days = 7) => {
      const expires = new Date(Date.now() + days * 86400000).toUTCString();
      document.cookie = `${name}=${encodeURIComponent(next)}; expires=${expires}; path=/; SameSite=Lax`;
      setValue(next);
    },
    [name],
  );

  const removeCookie = useCallback(() => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    setValue(null);
  }, [name]);

  return { value, setCookie, removeCookie } as const;
}

// claymorphism: applied to src\hooks\useCookie.ts
