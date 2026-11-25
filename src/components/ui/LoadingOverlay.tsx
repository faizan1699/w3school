"use client";

import Spinner from "@/components/ui/Spinner";

export default function LoadingOverlay({
  visible,
  label = "Loading…",
}: {
  visible: boolean;
  label?: string;
}) {
  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[80] flex flex-col items-center justify-center gap-3 bg-white/80 backdrop-blur-sm">
      <Spinner size={32} label={label} />
      <p className="text-sm font-semibold text-slate-600">{label}</p>
    </div>
  );
}

// claymorphism: applied to src\components\ui\LoadingOverlay.tsx
