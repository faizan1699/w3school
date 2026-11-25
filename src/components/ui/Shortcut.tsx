import Kbd from "@/components/ui/Kbd";

export default function Shortcut({
  keys,
  label,
}: {
  keys: readonly string[];
  label: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-slate-600">{label}</span>
      <div className="flex items-center gap-1">
        {keys.map((key, index) => (
          <span key={`${key}-${index}`} className="flex items-center gap-1">
            {index > 0 && (
              <span aria-hidden="true" className="text-xs text-slate-400">
                +
              </span>
            )}
            <Kbd>{key}</Kbd>
          </span>
        ))}
      </div>
    </div>
  );
}

// claymorphism: applied to src\components\ui\Shortcut.tsx
