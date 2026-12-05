export function formatPercentage(
  value: number,
  total: number,
  decimals = 0,
): string {
  if (total <= 0) {
    return `${(0).toFixed(decimals)}%`;
  }
  const percent = (value / total) * 100;
  return `${percent.toFixed(decimals)}%`;
}

// claymorphism: applied to src\lib\percentage.ts
