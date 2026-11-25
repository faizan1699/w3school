export interface TimelineItem {
  title: string;
  description?: string;
}

export default function Timeline({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ol className="relative space-y-6 border-l-2 border-emerald-100 pl-6">
      {items.map((item, index) => (
        <li key={`${item.title}-${index}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[1.9rem] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-emerald-500 bg-white"
          />
          <p className="text-sm font-bold text-slate-900">{item.title}</p>
          {item.description && (
            <p className="mt-1 text-xs leading-5 text-slate-600">
              {item.description}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

// claymorphism: applied to src\components\ui\Timeline.tsx
