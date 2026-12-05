export function randomInt(min: number, max: number): number {
  if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
    throw new Error("randomInt: requires integers with min <= max.");
  }
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// claymorphism: applied to src\lib\random-int.ts
