"use client";

import { useEffect, useRef, useState } from "react";

export function useOfflineStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [lastOnlineAt, setLastOnlineAt] = useState<number | null>(null);
  const [reconnectCount, setReconnectCount] = useState(0);
  const wasOffline = useRef(false);

  useEffect(() => {
    const sync = () => {
      const online = navigator.onLine;
      setIsOnline(online);

      if (online) {
        setLastOnlineAt(Date.now());
        if (wasOffline.current) {
          setReconnectCount((count) => count + 1);
        }
      } else {
        wasOffline.current = true;
      }
    };

    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);

    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  return { isOnline, lastOnlineAt, reconnectCount };
}
