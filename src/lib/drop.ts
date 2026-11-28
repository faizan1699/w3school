export function drop<T>(items: readonly T[], count: number): T[] {
  if (count < 0) {
    throw new Error("drop: count must be non-negative.");
  }
  return items.slice(count);
}

// claymorphism: applied to src\lib\drop.ts
