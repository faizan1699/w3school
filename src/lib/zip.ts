/** Pairs items from two arrays up to the shorter length. */
export function zip<A, B>(a: readonly A[], b: readonly B[]): Array<[A, B]> {
  const length = Math.min(a.length, b.length);
  const result: Array<[A, B]> = [];
  for (let i = 0; i < length; i += 1) {
    result.push([a[i], b[i]]);
  }
  return result;
}

// claymorphism: applied to src\lib\zip.ts
