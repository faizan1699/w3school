export function mergeObjects<T extends object, U extends object>(
  base: T,
  override: U,
): T & U {
  return { ...base, ...override };
}
