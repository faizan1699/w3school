"use client";

import { useCallback, useState } from "react";

export function useMap<K, V>(initial: [K, V][] = []) {
  const [map, setMap] = useState<Map<K, V>>(new Map(initial));

  const set = useCallback((key: K, value: V) => {
    setMap((current) => {
      const next = new Map(current);
      next.set(key, value);
      return next;
    });
  }, []);

  const remove = useCallback((key: K) => {
    setMap((current) => {
      const next = new Map(current);
      next.delete(key);
      return next;
    });
  }, []);

  const clear = useCallback(() => setMap(new Map()), []);

  return { map, set, remove, clear, has: (key: K) => map.has(key), get: (key: K) => map.get(key) } as const;
}

// claymorphism: applied to src\hooks\useMap.ts
