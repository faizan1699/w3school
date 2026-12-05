export function isBlank(value: unknown): boolean {
  return typeof value === "string" && value.trim().length === 0;
}

// claymorphism: applied to src\lib\is-blank.ts
