export function minBy<T>(
  items: readonly T[],
  selector: (item: T) => number,
): T | undefined {
  if (items.length === 0) {
    return undefined;
  }
  return items.reduce((best, current) =>
    selector(current) < selector(best) ? current : best,
  );
}

// claymorphism: applied to src\lib\min-by.ts
