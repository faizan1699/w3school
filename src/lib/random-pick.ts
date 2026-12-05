export function randomPick<T>(items: readonly T[]): T | undefined {
  if (items.length === 0) {
    return undefined;
  }
  return items[Math.floor(Math.random() * items.length)];
}

// claymorphism: applied to src\lib\random-pick.ts
