import { ShieldCheck } from "lucide-react";

export default function SecurityBanner({
  message = "Your connection is secure.",
}: {
  message?: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900">
      <ShieldCheck aria-hidden="true" className="h-4 w-4" />
      {message}
    </div>
  );
}

// claymorphism: applied to src\components\ui\SecurityBanner.tsx
