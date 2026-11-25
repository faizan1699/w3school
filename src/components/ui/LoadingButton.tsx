"use client";

import Spinner from "@/components/ui/Spinner";

export default function LoadingButton({
  loading = false,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      {...rest}
      disabled={loading || rest.disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-60 ${rest.className ?? ""}`}
    >
      {loading && <Spinner size={16} label="Loading" />}
      {children}
    </button>
  );
}

// claymorphism: applied to src\components\ui\LoadingButton.tsx
