export default function CodeBlock({
  code,
  language,
}: {
  code: string;
  language?: string;
}) {
  return (
    <div className="my-4 overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
      {language && (
        <div className="border-b border-slate-700 bg-slate-800 px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {language}
        </div>
      )}
      <pre className="code-font overflow-x-auto p-4 text-xs leading-relaxed text-emerald-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// claymorphism: applied to src\components\ui\CodeBlock.tsx
