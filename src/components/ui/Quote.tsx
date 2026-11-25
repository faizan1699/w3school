export default function Quote({
  children,
  author,
}: {
  children: string;
  author?: string;
}) {
  return (
    <blockquote className="my-6 border-l-4 border-emerald-500 bg-slate-50 py-4 pl-5 pr-4">
      <p className="text-sm italic leading-7 text-slate-700">{children}</p>
      {author && (
        <footer className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          — {author}
        </footer>
      )}
    </blockquote>
  );
}

// claymorphism: applied to src\components\ui\Quote.tsx
