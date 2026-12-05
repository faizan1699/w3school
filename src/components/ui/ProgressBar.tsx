export default function ProgressBar({
  value,
  max,
  label,
  colorClass = "bg-emerald-500",
  trackClass = "bg-emerald-100",
}: {
  value: number;
  max: number;
  label: string;
  colorClass?: string;
  trackClass?: string;
}) {
  const safeMax = max > 0 ? max : 1;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      className={`h-2.5 overflow-hidden rounded-full shadow-inner ring-1 ring-slate-900/5 ${trackClass}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={value}
    >
      <div
        className={`h-full rounded-full shadow-[0_0_12px_rgba(16,185,129,0.5)] transition-all ${colorClass}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

// claymorphism: applied to src\components\ui\ProgressBar.tsx
