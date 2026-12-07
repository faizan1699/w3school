export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-3xl border border-white/70 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gray-100" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded bg-gray-100" />
          <div className="h-3 w-1/2 rounded bg-gray-100" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-gray-100" />
        <div className="h-3 w-5/6 rounded bg-gray-100" />
      </div>
    </div>
  );
}

// claymorphism: applied to src\components\ui\SkeletonCard.tsx
