import { ArrowRight, List } from "lucide-react";
import ContentCard from "./ContentCard";

export default function LessonTableOfContents({
  items,
}: {
  items: { id: string; heading: string }[];
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <ContentCard className="mb-10 space-y-3">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
        <List aria-hidden="true" className="h-4 w-4" />
        On this page
      </p>
      <ul className="grid gap-1.5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
            >
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-emerald-500" />
              {item.heading}
            </a>
          </li>
        ))}
      </ul>
    </ContentCard>
  );
}
