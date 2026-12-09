"use client";

import { Wifi, WifiOff } from "lucide-react";
import { useOfflineStatus } from "@/hooks/useOfflineStatus";

interface OfflineStatusBadgeProps {
  className?: string;
}

export default function OfflineStatusBadge({
  className = "",
}: OfflineStatusBadgeProps) {
  const { isOnline } = useOfflineStatus();

  return (
    <span
      role="status"
      aria-live="polite"
      aria-atomic="true"
      title={isOnline ? "Online" : "Offline"}
      className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2 text-[10px] font-bold uppercase tracking-wider ${
        isOnline
          ? "border-emerald-200/80 bg-emerald-50/80 text-emerald-700"
          : "border-amber-200/80 bg-amber-50/80 text-amber-800"
      } ${className}`}
    >
      {isOnline ? (
        <Wifi aria-hidden="true" className="h-3.5 w-3.5" />
      ) : (
        <WifiOff aria-hidden="true" className="h-3.5 w-3.5" />
      )}
      <span className="hidden sm:inline">{isOnline ? "Online" : "Offline"}</span>
    </span>
  );
}
