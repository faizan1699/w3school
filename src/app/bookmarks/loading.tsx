export default function BookmarksLoading() {
  return (
    <main aria-busy="true" role="status" className="mx-auto min-h-screen max-w-5xl px-4 py-12 sm:py-16">
      <div className="h-4 w-36 animate-pulse rounded bg-slate-200/60" />
      <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-slate-200/60" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-3xl border border-white/70 bg-white/60 ring-1 ring-slate-900/5 backdrop-blur p-5"
          >
            <div className="h-11 w-11 rounded-xl bg-slate-200/60" />
            <div className="mt-4 h-5 w-3/4 rounded bg-slate-200/60" />
            <div className="mt-2 h-3 w-1/2 rounded bg-slate-200/60" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading saved lessons…</span>
    </main>
  );
}

// claymorphism: applied to src\app\bookmarks\loading.tsx
