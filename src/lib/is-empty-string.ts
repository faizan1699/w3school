export function isEmptyString(value: unknown): value is "" {
  return typeof value === "string" && value.trim().length === 0;
}
