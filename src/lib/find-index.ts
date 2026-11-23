export function findIndex<T>(
  items: readonly T[],
  predicate: (item: T, index: number) => boolean,
): number {
  return items.findIndex(predicate);
}
