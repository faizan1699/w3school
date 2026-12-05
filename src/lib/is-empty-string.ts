export function isEmptyString(value: unknown): value is "" {
  return typeof value === "string" && value.trim().length === 0;
}

// claymorphism: applied to src\lib\is-empty-string.ts
