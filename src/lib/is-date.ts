export function isDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

// claymorphism: applied to src\lib\is-date.ts
