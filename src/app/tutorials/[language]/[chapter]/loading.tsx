export default function ChapterLoading() {
  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-88px)] bg-gradient-to-b from-white via-white to-emerald-50/30">
      {/* Sidebar skeleton */}
      <div className="hidden w-64 shrink-0 border-r border-white/60 p-4 md:block">
        <div className="h-6 w-32 rounded bg-slate-200/60" />
        <div className="mt-4 space-y-2">
          {Array.from({ length: 10 }).map((_, index) => (
            <div key={index} className="h-4 rounded bg-slate-200/60" style={{ width: `${55 + ((index * 13) % 40)}%` }} />
          ))}
        </div>
      </div>

      {/* Article skeleton */}
      <div className="mx-auto flex-1 max-w-4xl px-4 sm:px-8 py-8">
        <div className="h-3 w-40 rounded bg-slate-200/60" />
        <div className="mt-6 flex justify-between">
          <div className="h-8 w-24 rounded bg-slate-200/60" />
          <div className="h-8 w-24 rounded bg-slate-200/60" />
        </div>
        <div className="mt-8 h-10 w-3/4 rounded bg-slate-200/60" />
        <div className="mt-4 h-4 w-28 rounded bg-slate-200/60" />
        <div className="mt-6 h-24 w-full rounded-lg bg-slate-200/60" />
        <div className="mt-10 space-y-3">
          <div className="h-5 w-1/2 rounded bg-slate-200/60" />
          <div className="h-4 w-full rounded bg-slate-200/60" />
          <div className="h-4 w-full rounded bg-slate-200/60" />
          <div className="h-4 w-5/6 rounded bg-slate-200/60" />
        </div>
        <div className="mt-8 h-40 w-full rounded-lg bg-slate-200/60" />
        <span className="sr-only">Loading lesson…</span>
      </div>
    </div>
  );
}

// claymorphism: applied to src/app/tutorials/[language]/[chapter]/loading.tsx
