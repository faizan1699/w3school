export default function BadgeCount({
  count,
  max = 99,
}: {
  count: number;
  max?: number;
}) {
  if (count <= 0) {
    return null;
  }

  const display = count > max ? `${max}+` : String(count);

  return (
    <span className="inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-black leading-none text-white">
      {display}
    </span>
  );
}

// claymorphism: applied to src\components\ui\BadgeCount.tsx
