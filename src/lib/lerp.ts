export function lerp(start: number, end: number, amount: number): number {
  return start + (end - start) * amount;
}

// claymorphism: applied to src\lib\lerp.ts
