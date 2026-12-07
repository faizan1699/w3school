import { SearchX } from "lucide-react";

export default function EmptyResults({
  query,
  onClear,
}: {
  query?: string;
  onClear?: () => void;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <SearchX aria-hidden="true" className="mx-auto h-8 w-8 text-slate-400" />
      <h2 className="mt-4 text-lg font-bold text-slate-900">
        No results found
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
        {query
          ? `We couldn't find anything matching "${query}".`
          : "Try adjusting your search or filters."}
      </p>
      {onClear && (
        <button
          type="button"
          onClick={onClear}
          className="mt-5 inline-flex rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          Clear search
        </button>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\ui\EmptyResults.tsx
