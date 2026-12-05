export default function ExercisesLoading() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50">
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="h-4 w-32 animate-pulse rounded bg-white/20" />
          <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-white/20" />
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-3xl border border-white/70 bg-white/60 ring-1 ring-slate-900/5 backdrop-blur bg-white p-5"
            >
              <div className="h-5 w-3/4 rounded bg-slate-200/60" />
              <div className="mt-2 h-3 w-1/2 rounded bg-slate-200/60" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading exercises…</span>
    </main>
  );
}

// claymorphism: applied to src\app\exercises\loading.tsx
