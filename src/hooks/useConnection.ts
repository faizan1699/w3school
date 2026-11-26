"use client";

import { useEffect, useState } from "react";

interface ConnectionInfo {
  effectiveType: string;
  downlink: number;
  rtt: number;
  saveData: boolean;
}

export function useConnection(): ConnectionInfo | null {
  const [info, setInfo] = useState<ConnectionInfo | null>(null);

  useEffect(() => {
    const connection = (navigator as Navigator & {
      connection?: {
        effectiveType?: string;
        downlink?: number;
        rtt?: number;
        saveData?: boolean;
        addEventListener?: (type: string, listener: () => void) => void;
        removeEventListener?: (type: string, listener: () => void) => void;
      };
    }).connection;

    if (!connection) {
      return;
    }

    const update = () => {
      setInfo({
        effectiveType: connection.effectiveType ?? "unknown",
        downlink: connection.downlink ?? 0,
        rtt: connection.rtt ?? 0,
        saveData: connection.saveData ?? false,
      });
    };

    update();
    connection.addEventListener?.("change", update);
    return () => connection.removeEventListener?.("change", update);
  }, []);

  return info;
}

// claymorphism: applied to src\hooks\useConnection.ts
