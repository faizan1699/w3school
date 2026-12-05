import type { ReactNode } from "react";

export default function GlassCard({ children }: { children: ReactNode }) {
  return (
    <div className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-lg backdrop-blur-md">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\GlassCard.tsx
