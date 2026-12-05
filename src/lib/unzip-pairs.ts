/** Splits an array of pairs into two parallel arrays. */
export function unzipPairs<T, U>(pairs: readonly [T, U][]): [T[], U[]] {
  const first: T[] = [];
  const second: U[] = [];
  for (const [a, b] of pairs) {
    first.push(a);
    second.push(b);
  }
  return [first, second];
}

// claymorphism: applied to src\lib\unzip-pairs.ts
