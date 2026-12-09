import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function InlineLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const content = (
    <>
      {children}
      {external && (
        <ArrowUpRight aria-hidden="true" className="inline h-3.5 w-3.5" />
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-emerald-700 underline-offset-4 transition hover:text-emerald-800 hover:underline"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-emerald-700 underline-offset-4 transition hover:text-emerald-800 hover:underline"
    >
      {content}
    </Link>
  );
}

// claymorphism: applied to src\components\ui\InlineLink.tsx
