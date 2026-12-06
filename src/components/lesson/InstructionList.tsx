export default function InstructionList({
  instructions,
  className = "",
}: {
  instructions: string[];
  className?: string;
}) {
  if (instructions.length === 0) {
    return null;
  }

  return (
    <ol className={`space-y-2 ${className}`}>
      {instructions.map((instruction, index) => (
        <li
          key={`${index}-${instruction}`}
          className="flex gap-2.5 text-sm leading-6 text-slate-700"
        >
          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
            {index + 1}
          </span>
          <span>{instruction}</span>
        </li>
      ))}
    </ol>
  );
}
