/** Creates a unique identifier with an optional prefix. */
export function createUid(prefix = "id"): string {
  const unique =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}-${unique}`;
}

// claymorphism: applied to src\lib\uid.ts
