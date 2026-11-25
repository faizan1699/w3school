import type { ReactNode } from "react";

export default function AvatarGroup({
  children,
  max,
}: {
  children: ReactNode;
  max?: number;
}) {
  const items = Array.isArray(children) ? children : [children];
  const visible = max ? items.slice(0, max) : items;
  const overflow = max ? items.length - max : 0;

  return (
    <div className="flex -space-x-2">
      {visible}
      {overflow > 0 && (
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-200 text-xs font-bold text-slate-600">
          +{overflow}
        </span>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\ui\AvatarGroup.tsx
