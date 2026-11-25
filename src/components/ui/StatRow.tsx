export default function StatRow({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-100 py-3 last:border-b-0">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        {hint && <p className="text-xs text-slate-500">{hint}</p>}
      </div>
      <span className="shrink-0 text-sm font-black text-slate-900">
        {value}
      </span>
    </div>
  );
}

// claymorphism: applied to src\components\ui\StatRow.tsx
