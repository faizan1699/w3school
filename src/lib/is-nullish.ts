export function isNullish(value: unknown): value is null | undefined {
  return value === null || value === undefined;
}

// claymorphism: applied to src\lib\is-nullish.ts
