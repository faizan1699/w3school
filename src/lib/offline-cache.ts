export interface OfflineCacheInfo {
  count: number;
  names: string[];
}

export async function getOfflineCacheInfo(): Promise<OfflineCacheInfo> {
  if (typeof caches === "undefined") {
    return { count: 0, names: [] };
  }

  const names = await caches.keys();
  const offlineNames = names.filter((name) => name.startsWith("w3school-"));
  return { count: offlineNames.length, names: offlineNames };
}

export async function clearOfflineCache(name: string): Promise<void> {
  if (typeof caches === "undefined" || !name.startsWith("w3school-")) {
    return;
  }

  await caches.delete(name);
}

export async function clearOfflineCaches(): Promise<void> {
  if (typeof caches === "undefined") {
    return;
  }

  const names = await caches.keys();
  await Promise.all(
    names
      .filter((name) => name.startsWith("w3school-"))
      .map((name) => caches.delete(name)),
  );

  if (typeof navigator !== "undefined" && navigator.serviceWorker?.controller) {
    navigator.serviceWorker.controller.postMessage("CLEAR_OFFLINE_CACHES");
  }
}

export async function warmOfflineRoutes(routes: string[]): Promise<void> {
  if (typeof window === "undefined" || !navigator.onLine) {
    return;
  }

  await Promise.all(
    routes.map(async (route) => {
      try {
        await fetch(route, {
          credentials: "same-origin",
          cache: "reload",
        });
      } catch (error) {
        // Warm-up is best effort; ignore individual failures.
      }
    }),
  );
}
