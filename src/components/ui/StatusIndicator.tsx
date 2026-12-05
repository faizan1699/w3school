export default function StatusIndicator({
  status = "idle",
}: {
  status?: "idle" | "loading" | "success" | "error";
}) {
  const colors = {
    idle: "bg-slate-400",
    loading: "bg-blue-500",
    success: "bg-emerald-500",
    error: "bg-rose-500",
  } as const;

  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2 w-2 rounded-full ${colors[status]} ${
        status === "loading" ? "animate-pulse" : ""
      }`}
    />
  );
}

// claymorphism: applied to src\components\ui\StatusIndicator.tsx
