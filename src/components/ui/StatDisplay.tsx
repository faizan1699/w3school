export default function StatDisplay({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend?: "up" | "down" | "neutral";
}) {
  const trendColors = {
    up: "text-emerald-600",
    down: "text-rose-600",
    neutral: "text-slate-500",
  } as const;

  return (
    <div className="rounded-3xl border border-white/70 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-3xl font-black text-slate-900">{value}</p>
      {trend && (
        <p className={`mt-1 text-xs font-semibold ${trendColors[trend]}`}>
          {trend === "up" ? "â†‘" : trend === "down" ? "â†“" : "â†’"} trend
        </p>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\ui\StatDisplay.tsx
