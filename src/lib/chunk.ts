export function chunk<T>(items: readonly T[], size: number): T[][] {
  if (size < 1) {
    throw new Error("chunk: size must be at least 1.");
  }
  const batches: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    batches.push([...items.slice(i, i + size)]);
  }
  return batches;
}

// claymorphism: applied to src\lib\chunk.ts
