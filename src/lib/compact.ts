export function compact<T>(items: readonly (T | null | undefined | false | 0 | "")[]): T[] {
  return items.filter(Boolean) as T[];
}

// claymorphism: applied to src\lib\compact.ts
