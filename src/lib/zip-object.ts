export function zipObject<K extends string, V>(
  keys: readonly K[],
  values: readonly V[],
): Record<K, V> {
  const result = {} as Record<K, V>;
  const length = Math.min(keys.length, values.length);
  for (let i = 0; i < length; i += 1) {
    result[keys[i]] = values[i];
  }
  return result;
}
