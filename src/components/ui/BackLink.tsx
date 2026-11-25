import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function BackLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
    >
      <ChevronLeft aria-hidden="true" className="h-4 w-4" />
      {label}
    </Link>
  );
}

// claymorphism: applied to src\components\ui\BackLink.tsx
