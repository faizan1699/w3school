"use client";

import { useEffect, useState } from "react";

export default function Toast({
  message,
  tone = "info",
  durationMs = 3000,
  onDismiss,
}: {
  message: string;
  tone?: "info" | "success" | "error";
  durationMs?: number;
  onDismiss: () => void;
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onDismiss();
    }, durationMs);
    return () => clearTimeout(timer);
  }, [durationMs, onDismiss]);

  if (!visible) {
    return null;
  }

  const toneClasses = {
    info: "bg-slate-900 text-white",
    success: "bg-emerald-600 text-white",
    error: "bg-rose-600 text-white",
  } as const;

  return (
    <div
      role="status"
      className={`fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg ${toneClasses[tone]}`}
    >
      {message}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Toast.tsx
