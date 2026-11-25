import { ShieldCheck } from "lucide-react";

export default function SecurityBadge({
  label = "Secure",
}: {
  label?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
      <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

// claymorphism: applied to src\components\ui\SecurityBadge.tsx
