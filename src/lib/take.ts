export function take<T>(items: readonly T[], count: number): T[] {
  if (count < 0) {
    throw new Error("take: count must be non-negative.");
  }
  return items.slice(0, count);
}
