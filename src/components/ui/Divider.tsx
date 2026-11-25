export default function Divider({ label }: { label?: string }) {
  if (!label) {
    return <hr className="border-t border-slate-200" />;
  }
  return (
    <div className="flex items-center gap-3">
      <span className="h-px flex-1 bg-slate-200" />
      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
        {label}
      </span>
      <span className="h-px flex-1 bg-slate-200" />
    </div>
  );
}

// claymorphism: applied to src\components\ui\Divider.tsx
