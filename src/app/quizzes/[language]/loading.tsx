export default function QuizLoading() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
      <div className="h-4 w-32 animate-pulse rounded bg-gray-100" />
      <div className="mt-4 h-8 w-2/3 animate-pulse rounded bg-gray-100" />
      <div className="mt-8 space-y-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-xl border border-gray-200 p-4"
          >
            <div className="h-4 w-3/4 rounded bg-gray-100" />
            <div className="mt-3 h-3 w-1/2 rounded bg-gray-100" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading quiz…</span>
    </main>
  );
}

// claymorphism: applied to src/app/quizzes/[language]/loading.tsx
