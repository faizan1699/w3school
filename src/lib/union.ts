export function union<T>(...arrays: readonly (readonly T[])[]): T[] {
  return [...new Set(arrays.flat())];
}
