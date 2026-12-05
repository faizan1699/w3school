export function isRegExp(value: unknown): value is RegExp {
  return value instanceof RegExp;
}

// claymorphism: applied to src\lib\is-regexp.ts
