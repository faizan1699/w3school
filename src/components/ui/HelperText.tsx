export default function HelperText({
  children,
  tone = "muted",
}: {
  children: React.ReactNode;
  tone?: "muted" | "error" | "success";
}) {
  const toneClasses = {
    muted: "text-slate-500",
    error: "text-rose-700",
    success: "text-emerald-700",
  } as const;

  return <p className={`mt-1 text-xs ${toneClasses[tone]}`}>{children}</p>;
}

// claymorphism: applied to src\components\ui\HelperText.tsx
