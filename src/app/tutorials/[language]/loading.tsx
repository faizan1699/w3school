import ContentCard from "@/components/lesson/ContentCard";

export default function TutorialLanguageLoading() {
  return (
    <main
      aria-busy="true"
      role="status"
      className="mx-auto min-h-screen max-w-6xl px-4 py-12 sm:py-16"
    >
      <div className="h-4 w-36 animate-pulse rounded bg-slate-200/60" />
      <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-slate-200/60" />
      <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-slate-200/60" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, index) => (
          <ContentCard key={index} className="space-y-3">
            <div className="h-9 w-9 animate-pulse rounded-lg bg-slate-200/60" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200/60" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-slate-200/60" />
          </ContentCard>
        ))}
      </div>
      <span className="sr-only">Loading tutorials...</span>
    </main>
  );
}
