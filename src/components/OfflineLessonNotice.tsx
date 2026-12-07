"use client";

import { CloudOff } from "lucide-react";
import { useOfflineStatus } from "@/hooks/useOfflineStatus";

export default function OfflineLessonNotice() {
  const { isOnline } = useOfflineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      className="mb-4 flex items-center gap-2 rounded-2xl border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-sm font-semibold text-amber-900 backdrop-blur"
    >
      <CloudOff aria-hidden="true" className="h-4 w-4 shrink-0" />
      You are offline. This lesson is being served from your cache.
    </div>
  );
}
