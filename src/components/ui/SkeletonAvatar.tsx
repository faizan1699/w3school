export default function SkeletonAvatar({ size = 40 }: { size?: number }) {
  return (
    <div
      aria-hidden="true"
      className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 animate-pulse rounded-full bg-gray-200"
      style={{ width: size, height: size }}
    />
  );
}

// claymorphism: applied to src\components\ui\SkeletonAvatar.tsx
