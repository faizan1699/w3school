export default function StatusDot({
  status = "neutral",
}: {
  status?: "success" | "warning" | "danger" | "neutral";
}) {
  const colors = {
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-rose-500",
    neutral: "bg-slate-400",
  } as const;

  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2.5 w-2.5 rounded-full ${colors[status]}`}
    />
  );
}

// claymorphism: applied to src\components\ui\StatusDot.tsx
