export default function PulseDot({
  color = "emerald",
}: {
  color?: "emerald" | "rose" | "amber" | "blue";
}) {
  const colors = {
    emerald: "bg-emerald-500",
    rose: "bg-rose-500",
    amber: "bg-amber-500",
    blue: "bg-blue-500",
  } as const;

  return (
    <span className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 relative inline-flex h-2.5 w-2.5">
      <span
        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${colors[color]}`}
      />
      <span
        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${colors[color]}`}
      />
    </span>
  );
}

// claymorphism: applied to src\components\ui\PulseDot.tsx
