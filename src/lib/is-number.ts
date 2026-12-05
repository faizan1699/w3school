export function isNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

// claymorphism: applied to src\lib\is-number.ts
