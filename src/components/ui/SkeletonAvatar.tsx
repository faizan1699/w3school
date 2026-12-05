export default function SkeletonAvatar({ size = 40 }: { size?: number }) {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-full bg-gray-200"
      style={{ width: size, height: size }}
    />
  );
}

// claymorphism: applied to src\components\ui\SkeletonAvatar.tsx
