export function isFunction(value: unknown): value is (...args: unknown[]) => unknown {
  return typeof value === "function";
}

// claymorphism: applied to src\lib\is-function.ts
