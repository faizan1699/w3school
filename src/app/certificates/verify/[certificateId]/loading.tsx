export default function CertificatesVerifyLoading() {
  return (
    <main aria-busy="true" role="status" className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <div className="h-4 w-36 animate-pulse rounded bg-gray-100" />
      <div className="mt-4 h-10 w-2/3 animate-pulse rounded bg-gray-100" />
      <div className="mt-8 h-48 animate-pulse rounded-2xl bg-gray-100" />
      <span className="sr-only">Loading certificate…</span>
    </main>
  );
}

// claymorphism: applied to src\app\certificates\verify\[certificateId]\loading.tsx
