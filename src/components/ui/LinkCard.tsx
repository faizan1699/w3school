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
      className="group block rounded-3xl border border-white/70 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)]"
    >
      {children}
    </Link>
  );
}

// claymorphism: applied to src\components\ui\LinkCard.tsx
