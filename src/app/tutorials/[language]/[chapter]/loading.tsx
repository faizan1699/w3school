import ContentCard from "@/components/lesson/ContentCard";

export default function Loading() {
  return (
    <div className="flex min-h-[calc(100vh-88px)] flex-col bg-gradient-to-b from-white via-white to-emerald-50/30 md:flex-row">
      <div className="hidden w-64 shrink-0 border-r border-white/60 bg-white/60 p-4 backdrop-blur md:block">
        <div className="h-6 w-32 animate-pulse rounded bg-slate-200/60" />
        <div className="mt-4 space-y-2">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="h-4 animate-pulse rounded bg-slate-200/60"
              style={{ width: `${55 + ((index * 13) % 40)}%` }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-8">
        <div className="mb-6 h-4 w-40 animate-pulse rounded bg-slate-200/60" />
        <div className="mb-4 h-10 w-3/4 animate-pulse rounded bg-slate-200/60" />
        <ContentCard className="mb-6 h-24 animate-pulse">
          <span className="sr-only">Loading lesson</span>
        </ContentCard>
        <div className="mb-10 grid gap-2 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-8 animate-pulse rounded-xl bg-slate-200/60"
            />
          ))}
        </div>
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <ContentCard key={index} className="space-y-3">
              <div className="h-6 w-1/2 animate-pulse rounded bg-slate-200/60" />
              <div className="h-4 w-full animate-pulse rounded bg-slate-200/60" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200/60" />
              <div className="h-40 animate-pulse rounded-2xl bg-slate-200/60" />
            </ContentCard>
          ))}
        </div>
      </div>
    </div>
  );
}
