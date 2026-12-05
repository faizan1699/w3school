export function intersection<T>(a: readonly T[], b: readonly T[]): T[] {
  const setB = new Set(b);
  return [...new Set(a.filter((item) => setB.has(item)))];
}

// claymorphism: applied to src\lib\intersection.ts
