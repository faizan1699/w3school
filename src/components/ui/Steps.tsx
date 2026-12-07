export default function Steps({
  items,
  current,
}: {
  items: readonly string[];
  current: number;
}) {
  return (
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs font-semibold">
      {items.map((item, index) => {
        const isDone = index < current;
        const isCurrent = index === current;
        return (
          <li
            key={item}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 ${
              isCurrent
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : isDone
                  ? "border-emerald-200 bg-white text-emerald-700"
                  : "border-white/70 bg-white text-slate-400"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-black ${
                isCurrent
                  ? "bg-emerald-600 text-white"
                  : isDone
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-400"
              }`}
            >
              {isDone ? "âœ“" : index + 1}
            </span>
            {item}
          </li>
        );
      })}
    </ol>
  );
}

// claymorphism: applied to src\components\ui\Steps.tsx
