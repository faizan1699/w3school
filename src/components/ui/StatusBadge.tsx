import StatusDot from "@/components/ui/StatusDot";

export default function StatusBadge({
  label,
  status = "neutral",
}: {
  label: string;
  status?: "success" | "warning" | "danger" | "neutral";
}) {
  return (
    <span className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
      <StatusDot status={status} />
      {label}
    </span>
  );
}

// claymorphism: applied to src\components\ui\StatusBadge.tsx
