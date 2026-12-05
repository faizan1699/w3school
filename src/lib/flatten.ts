export function flatten<T>(items: readonly (T | T[])[]): T[] {
  const result: T[] = [];
  for (const item of items) {
    if (Array.isArray(item)) {
      result.push(...item);
    } else {
      result.push(item);
    }
  }
  return result;
}

// claymorphism: applied to src\lib\flatten.ts
