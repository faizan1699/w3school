import type { ReactNode } from "react";

export default function CardFooter({ children }: { children: ReactNode }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3">
      {children}
    </div>
  );
}

// claymorphism: applied to src\components\ui\CardFooter.tsx
