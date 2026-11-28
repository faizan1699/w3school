export function average(values: readonly number[]): number {
  if (values.length === 0) {
    throw new Error("average: requires at least one value.");
  }
  const sum = values.reduce((total, value) => total + value, 0);
  return sum / values.length;
}

// claymorphism: applied to src\lib\average.ts
