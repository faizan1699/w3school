export default function Label({
  children,
  htmlFor,
  required = false,
}: {
  children: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
    >
      {children}
      {required && (
        <span aria-hidden="true" className="ml-1 text-rose-600">
          *
        </span>
      )}
    </label>
  );
}

// claymorphism: applied to src\components\ui\Label.tsx
