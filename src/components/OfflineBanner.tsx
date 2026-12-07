"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, WifiOff } from "lucide-react";
import { useOfflineStatus } from "@/hooks/useOfflineStatus";

export default function OfflineBanner() {
  const { isOnline, reconnectCount } = useOfflineStatus();
  const [showBackOnline, setShowBackOnline] = useState(false);

  useEffect(() => {
    if (!isOnline || reconnectCount === 0) {
      return;
    }

    setShowBackOnline(true);
    const timer = window.setTimeout(() => setShowBackOnline(false), 3500);
    return () => window.clearTimeout(timer);
  }, [isOnline, reconnectCount]);

  if (!isOnline) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="sticky top-[4.25rem] z-40 border-b border-amber-200/80 bg-amber-50/95 px-4 py-2 text-center text-xs font-semibold text-amber-900 backdrop-blur"
      >
        <span className="inline-flex items-center gap-2">
          <WifiOff aria-hidden="true" className="h-3.5 w-3.5" />
          You are offline. Cached lessons and saved progress are still available.
        </span>
      </div>
    );
  }

  if (!showBackOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="sticky top-[4.25rem] z-40 border-b border-emerald-200/80 bg-emerald-50/95 px-4 py-2 text-center text-xs font-semibold text-emerald-900 backdrop-blur"
    >
      <span className="inline-flex items-center gap-2">
        <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
        Back online. Your cached lessons are up to date.
      </span>
    </div>
  );
}
