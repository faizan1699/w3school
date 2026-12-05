export function findIndex<T>(
  items: readonly T[],
  predicate: (item: T, index: number) => boolean,
): number {
  return items.findIndex(predicate);
}

// claymorphism: applied to src\lib\find-index.ts
