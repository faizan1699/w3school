import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs font-medium text-gray-500">
      <Link href="/" className="flex items-center gap-1 transition hover:text-[#04AA6D]">
        <Home aria-hidden="true" className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
          <span aria-hidden="true">/</span>
          {item.href && index < items.length - 1 ? (
            <Link href={item.href} className="transition hover:text-[#04AA6D]">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-gray-900">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// claymorphism: applied to src\components\ui\Breadcrumbs.tsx
