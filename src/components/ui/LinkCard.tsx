import Link from "next/link";
import type { ReactNode } from "react";

export default function LinkCard({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
    >
      {children}
    </Link>
  );
}

// claymorphism: applied to src\components\ui\LinkCard.tsx
