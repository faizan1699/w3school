export function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

// claymorphism: applied to src\lib\sum.ts
