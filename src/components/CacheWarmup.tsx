"use client";

import { useEffect } from "react";
import { warmOfflineRoutes } from "@/lib/offline-cache";
import { PRECACHE_ROUTES } from "@/lib/precache-routes";

export default function CacheWarmup() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    if (!("serviceWorker" in navigator)) {
      return;
    }

    const warm = () => {
      void warmOfflineRoutes(PRECACHE_ROUTES);
    };

    const timer = window.setTimeout(warm, 3500);
    window.addEventListener("online", warm);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", warm);
    };
  }, []);

  return null;
}
