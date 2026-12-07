import type { ReactNode } from "react";

type AlertVariant = "info" | "success" | "warning";

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  info: "border-blue-200 bg-blue-50 text-blue-900",
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  warning: "border-amber-300 bg-amber-50 text-amber-950",
};

export default function Alert({
  variant = "info",
  title,
  children,
}: {
  variant?: AlertVariant;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className={`rounded-3xl border p-4 text-sm leading-6 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] backdrop-blur ${VARIANT_CLASSES[variant]}`}
    >
      <p className="font-bold">{title}</p>
      {children && <div className="mt-1">{children}</div>}
    </div>
  );
}

// claymorphism: applied to src\components\ui\Alert.tsx
