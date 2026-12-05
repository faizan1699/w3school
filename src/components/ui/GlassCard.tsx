import type { ReactNode } from "react";

export default function GlassCard({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-lg backdrop-blur-md">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\GlassCard.tsx
