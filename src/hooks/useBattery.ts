"use client";

import { useEffect, useState } from "react";

export interface BatteryInfo {
  level: number;
  charging: boolean;
}

export function useBattery() {
  const [info, setInfo] = useState<BatteryInfo | null>(null);

  useEffect(() => {
    const battery = (navigator as Navigator & {
      getBattery?: () => Promise<{
        level: number;
        charging: boolean;
        addEventListener: (type: string, listener: () => void) => void;
        removeEventListener: (type: string, listener: () => void) => void;
      }>;
    }).getBattery;

    if (!battery) {
      return;
    }

    let bat: Awaited<ReturnType<NonNullable<typeof battery>>> | null = null;

    const update = () => {
      if (bat) {
        setInfo({ level: bat.level, charging: bat.charging });
      }
    };

    battery()
      .then((result) => {
        bat = result;
        update();
        result.addEventListener("levelchange", update);
        result.addEventListener("chargingchange", update);
      })
      .catch(() => setInfo(null));

    return () => {
      bat?.removeEventListener("levelchange", update);
      bat?.removeEventListener("chargingchange", update);
    };
  }, []);

  return info;
}

// claymorphism: applied to src\hooks\useBattery.ts
