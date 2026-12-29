"use client";

import { useCallback, useEffect, useState } from "react";
import { Copy, Database, Download, RefreshCw, ShieldCheck, Trash2, X } from "lucide-react";
import { clearOfflineCache, clearOfflineCaches, getOfflineCacheInfo } from "@/lib/offline-cache";

function formatBytes(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  if (bytes < 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

export default function OfflineManager() {
  const [cacheInfo, setCacheInfo] = useState<{ count: number; names: string[] }>(
    { count: 0, names: [] },
  );
  const [storageEstimate, setStorageEstimate] = useState<{
    usage: number;
    quota: number;
  } | null>(null);
  const [busy, setBusy] = useState(false);
  const [persistMessage, setPersistMessage] = useState<string | null>(null);
  const [lastRefreshed, setLastRefreshed] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState(true);

  const refresh = useCallback(async () => {
    setBusy(true);
    try {
      const [nextCacheInfo, estimate] = await Promise.all([
        getOfflineCacheInfo(),
        navigator.storage?.estimate?.() ?? Promise.resolve(null),
      ]);
      setCacheInfo(nextCacheInfo);
      if (
        estimate &&
        typeof estimate.usage === "number" &&
        typeof estimate.quota === "number" &&
        estimate.quota > 0
      ) {
        setStorageEstimate({
          usage: estimate.usage,
          quota: estimate.quota,
        });
      }
      setLastRefreshed(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
      return true;
    } catch {
      setPersistMessage("Offline cache information could not be refreshed.");
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    void refresh();

    const handleOnline = () => {
      setIsOnline(true);
      void refresh().then((didRefresh) =>
        setPersistMessage(
          didRefresh
            ? "Connection restored. Offline cache refreshed."
            : "Connection restored, but offline cache information could not be refreshed.",
        ),
      );
    };
    const handleOffline = () => {
      setIsOnline(false);
      setPersistMessage(
        "You are offline. Showing the last known cache statistics.",
      );
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        setIsOnline(navigator.onLine);
        void refresh();
      }
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [refresh]);

  const requestPersistence = async () => {
    setBusy(true);
    try {
      if (!navigator.storage?.persist) {
        setPersistMessage("Persistent storage is not supported in this browser.");
        return;
      }
      const alreadyPersisted = await navigator.storage.persisted?.();
      const granted = alreadyPersisted || (await navigator.storage.persist());
      setPersistMessage(
        granted
          ? "Persistent storage is enabled for offline lessons."
          : "The browser did not grant persistent storage.",
      );
    } catch {
      setPersistMessage("Persistent storage could not be requested.");
    } finally {
      setBusy(false);
    }
  };

  const copyCacheSummary = async () => {
    const storageText = storageEstimate
      ? formatBytes(storageEstimate.usage) + " of " + formatBytes(storageEstimate.quota) + " used"
      : "Storage estimate unavailable";
    const summary =
      cacheInfo.count +
      " offline cache" +
      (cacheInfo.count === 1 ? "" : "s") +
      " ready. " +
      storageText +
      ".";
    try {
      await navigator.clipboard.writeText(summary);
      setPersistMessage("Offline cache summary copied to your clipboard.");
    } catch {
      setPersistMessage("Offline cache summary could not be copied.");
    }
  };

  const copyCacheNames = async () => {
    if (cacheInfo.names.length === 0) {
      return;
    }
    try {
      await navigator.clipboard.writeText(cacheInfo.names.join("\n"));
      setPersistMessage("Offline cache names copied to your clipboard.");
    } catch {
      setPersistMessage("Offline cache names could not be copied.");
    }
  };

  const exportReport = async () => {
    let persisted: boolean | null = null;
    try {
      persisted = (await navigator.storage?.persisted?.()) ?? null;
    } catch {
      persisted = null;
    }
    const report = {
      generatedAt: new Date().toISOString(),
      lastRefreshed,
      cacheCount: cacheInfo.count,
      cacheNames: cacheInfo.names,
      storage: storageEstimate
        ? {
            usageBytes: storageEstimate.usage,
            quotaBytes: storageEstimate.quota,
          }
        : null,
      persistentStorage: persisted,
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download =
      "w3school-offline-report-" +
      new Date().toISOString().slice(0, 10) +
      ".json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setPersistMessage("Offline report downloaded.");
  };

  const clearSingleCache = async (cacheName: string) => {
    if (busy) {
      return;
    }
    const confirmed = window.confirm(
      "Delete offline cache \"" +
        cacheName +
        "\"? Cached lessons stored in this cache will need to be downloaded again.",
    );
    if (!confirmed) {
      return;
    }
    setBusy(true);
    try {
      await clearOfflineCache(cacheName);
      const didRefresh = await refresh();
      setPersistMessage(
        didRefresh
          ? "Offline cache deleted: " + cacheName + "."
          : "Offline cache " +
              cacheName +
              " was deleted, but cache details could not be refreshed.",
      );
    } catch {
      setPersistMessage("Offline cache " + cacheName + " could not be deleted.");
    } finally {
      setBusy(false);
    }
  };

  const clear = async () => {
    if (cacheInfo.count === 0) {
      setPersistMessage("There are no offline caches to clear.");
      return;
    }
    const confirmed = window.confirm(
      "Clear " +
        cacheInfo.count +
        " offline cache" +
        (cacheInfo.count === 1 ? "" : "s") +
        "? Cached lessons will need to be downloaded again.",
    );
    if (!confirmed) {
      return;
    }
    setBusy(true);
    try {
      await clearOfflineCaches();
      await refresh();
      setPersistMessage("Offline caches cleared.");
    } catch {
      setPersistMessage("Offline caches could not be cleared.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-6 space-y-3 text-left">
      <div className="rounded-2xl border border-white/70 bg-white/70 p-4 text-sm text-slate-600 backdrop-blur">
        <p className="flex items-center gap-2 font-bold text-slate-800">
          <Database aria-hidden="true" className="h-4 w-4 text-emerald-600" />
          Offline cache
        </p>
        <p className="mt-1 text-xs">
          {cacheInfo.count > 0
            ? `${cacheInfo.count} cache${cacheInfo.count === 1 ? "" : "s"} ready for offline use.`
            : "No offline caches found yet. Open a lesson while online to cache it."}
        </p>
        {cacheInfo.names.length > 0 ? (
          <div className="mt-2">
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
              Active caches
            </p>
            <ul className="mt-1 flex flex-wrap gap-1.5">
              {cacheInfo.names.map((cacheName) => (
                <li
                  key={cacheName}
                  className="inline-flex max-w-full items-center gap-1 rounded-full border border-slate-200 bg-white/80 py-1 pl-2.5 pr-1 text-[10px] text-slate-500"
                >
                  <span className="break-all">{cacheName}</span>
                  <button
                    type="button"
                    onClick={() => void clearSingleCache(cacheName)}
                    disabled={busy}
                    aria-label={`Delete offline cache ${cacheName}`}
                    title={`Delete ${cacheName}`}
                    className="rounded-full p-0.5 text-slate-400 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <X aria-hidden="true" className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {lastRefreshed ? (
          <p className="mt-1 text-[10px] text-slate-400">
            Last checked at {lastRefreshed}
          </p>
        ) : null}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
              isOnline
                ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isOnline ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            {isOnline ? "Online" : "Offline"}
          </span>
          <span className="text-[10px] text-slate-400">
            {isOnline
              ? "Cache statistics refresh automatically when you return to this tab."
              : "Reconnect to refresh cache statistics automatically."}
          </span>
        </div>
        {storageEstimate ? (
          <div className="mt-3 border-t border-slate-100 pt-2 text-xs text-slate-500">
            <div className="flex items-center justify-between gap-3">
              <span>Browser storage used</span>
              <span className="font-semibold text-slate-700">
                {formatBytes(storageEstimate.usage)} of{" "}
                {formatBytes(storageEstimate.quota)}
              </span>
            </div>
            <div
              className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Browser storage used"
              aria-valuemin={0}
              aria-valuemax={storageEstimate.quota}
              aria-valuenow={Math.min(
                storageEstimate.usage,
                storageEstimate.quota,
              )}
            >
              <div
                className="h-full rounded-full bg-emerald-500"
                style={{
                  width: `${Math.min(
                    100,
                    (storageEstimate.usage / storageEstimate.quota) * 100,
                  )}%`,
                }}
              />
            </div>
            {storageEstimate.usage / storageEstimate.quota >= 0.8 ? (
              <p className="mt-2 text-xs font-semibold text-amber-800">
                Browser storage is over 80% full. Clear the offline cache or remove unused site data.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => void refresh()}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-wait disabled:opacity-60"
        >
          <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
          Refresh
        </button>
        <button
          type="button"
          onClick={() => void requestPersistence()}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/80 px-3 py-2 text-xs font-bold text-emerald-800 shadow-sm backdrop-blur transition hover:border-emerald-300 disabled:cursor-wait disabled:opacity-60"
        >
          <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
          Persist storage
        </button>
        <button
          type="button"
          onClick={() => void copyCacheSummary()}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700"
        >
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          Copy summary
        </button>
        <button
          type="button"
          onClick={() => void exportReport()}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700"
        >
          <Download aria-hidden="true" className="h-3.5 w-3.5" />
          Download report
        </button>
        <button
          type="button"
          onClick={() => void copyCacheNames()}
          disabled={cacheInfo.names.length === 0}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/70 bg-white/80 px-3 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Database aria-hidden="true" className="h-3.5 w-3.5" />
          Copy cache names
        </button>
        <button
          type="button"
          onClick={() => void clear()}
          disabled={busy || cacheInfo.count === 0}
          className="inline-flex items-center gap-2 rounded-2xl border border-red-200/80 bg-red-50/80 px-3 py-2 text-xs font-bold text-red-700 shadow-sm backdrop-blur transition hover:border-red-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
          Clear cache
        </button>
      </div>
      {persistMessage ? (
        <p role="status" aria-live="polite" className="text-xs font-semibold text-slate-600">
          {persistMessage}
        </p>
      ) : null}
    </div>
  );
}
