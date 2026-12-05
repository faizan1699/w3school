export function range(start: number, end: number, step = 1): number[] {
  if (step <= 0) {
    throw new Error("range: step must be positive.");
  }
  const result: number[] = [];
  for (let value = start; value < end; value += step) {
    result.push(value);
  }
  return result;
}

// claymorphism: applied to src\lib\range.ts
