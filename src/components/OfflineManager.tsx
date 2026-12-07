"use client";

import { useEffect, useState } from "react";
import { Database, RefreshCw, Trash2 } from "lucide-react";
import { clearOfflineCaches, getOfflineCacheInfo } from "@/lib/offline-cache";

export default function OfflineManager() {
  const [cacheInfo, setCacheInfo] = useState<{ count: number; names: string[] }>(
    { count: 0, names: [] },
  );
  const [busy, setBusy] = useState(false);

  const refresh = async () => {
    setBusy(true);
    try {
      setCacheInfo(await getOfflineCacheInfo());
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const clear = async () => {
    setBusy(true);
    try {
      await clearOfflineCaches();
      await refresh();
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
          <p className="mt-1 break-all text-[10px] text-slate-400">
            {cacheInfo.names.join(", ")}
          </p>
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
          onClick={() => void clear()}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-2xl border border-red-200/80 bg-red-50/80 px-3 py-2 text-xs font-bold text-red-700 shadow-sm backdrop-blur transition hover:border-red-300 disabled:cursor-wait disabled:opacity-60"
        >
          <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
          Clear cache
        </button>
      </div>
    </div>
  );
}
