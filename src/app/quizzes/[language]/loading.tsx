export default function QuizLoading() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-12 sm:py-16">
      <div className="h-4 w-32 animate-pulse rounded bg-slate-200/60" />
      <div className="mt-4 h-8 w-2/3 animate-pulse rounded bg-slate-200/60" />
      <div className="mt-8 space-y-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-2xl border border-white/70 bg-white/60 ring-1 ring-slate-900/5 backdrop-blur p-4"
          >
            <div className="h-4 w-3/4 rounded bg-slate-200/60" />
            <div className="mt-3 h-3 w-1/2 rounded bg-slate-200/60" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading quiz…</span>
    </main>
  );
}

// claymorphism: applied to src/app/quizzes/[language]/loading.tsx
