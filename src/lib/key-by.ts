export function keyBy<T>(
  items: readonly T[],
  keyOf: (item: T) => string,
): Record<string, T> {
  const result: Record<string, T> = {};
  for (const item of items) {
    result[keyOf(item)] = item;
  }
  return result;
}

// claymorphism: applied to src\lib\key-by.ts
