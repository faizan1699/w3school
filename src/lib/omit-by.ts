export function omitBy<T extends object>(
  source: T,
  predicate: (value: T[keyof T], key: keyof T) => boolean,
): Partial<T> {
  const result: Partial<T> = {};
  for (const key of Object.keys(source) as Array<keyof T>) {
    if (!predicate(source[key], key)) {
      result[key] = source[key];
    }
  }
  return result;
}

// claymorphism: applied to src\lib\omit-by.ts
