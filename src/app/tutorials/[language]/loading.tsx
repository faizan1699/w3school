export default function TutorialLanguageLoading() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-12 sm:py-16">
      <div className="h-4 w-36 rounded bg-slate-200/60" />
      <div className="mt-4 h-10 w-2/3 rounded bg-slate-200/60" />
      <div className="mt-3 h-4 w-1/2 rounded bg-slate-200/60" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="rounded-3xl border border-white/70 bg-white/60 ring-1 ring-slate-900/5 backdrop-blur p-5"
          >
            <div className="h-9 w-9 rounded-lg bg-slate-200/60" />
            <div className="mt-4 h-5 w-3/4 rounded bg-slate-200/60" />
            <div className="mt-2 h-3 w-1/2 rounded bg-slate-200/60" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading tutorials…</span>
    </main>
  );
}

// claymorphism: applied to src/app/tutorials/[language]/loading.tsx
