export default function Loading() {
  return (
    <main className="bg-gradient-to-br from-white/80 to-slate-50/80 backdrop-blur mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="h-4 w-36 animate-pulse rounded bg-gray-100" />
      <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-gray-100" />
      <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-gray-100" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-2xl border border-gray-200 p-5"
          >
            <div className="h-9 w-9 rounded-lg bg-gray-100" />
            <div className="mt-4 h-5 w-3/4 rounded bg-gray-100" />
            <div className="mt-2 h-3 w-1/2 rounded bg-gray-100" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </main>
  );
}

// claymorphism: applied to src\app\loading.tsx
