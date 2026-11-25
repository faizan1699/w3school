export default function Rating({
  value,
  max = 5,
  label,
}: {
  value: number;
  max?: number;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(max, value));

  return (
    <div
      role="img"
      aria-label={label ?? `${clamped} out of ${max} stars`}
      className="inline-flex items-center gap-1"
    >
      {Array.from({ length: max }).map((_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={
            index < clamped ? "text-amber-400" : "text-slate-300"
          }
        >
          ★
        </span>
      ))}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Rating.tsx
