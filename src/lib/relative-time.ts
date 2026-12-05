export function formatRelativeTime(
  input: string | number | Date,
  now: Date = new Date(),
): string {
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    throw new Error("formatRelativeTime: invalid date input.");
  }

  const seconds = Math.round((now.getTime() - date.getTime()) / 1000);
  const units: Array<[string, number]> = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["week", 60 * 60 * 24 * 7],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
  ];

  for (const [unit, secondsInUnit] of units) {
    const amount = Math.floor(seconds / secondsInUnit);
    if (amount >= 1) {
      return `${amount} ${unit}${amount > 1 ? "s" : ""} ago`;
    }
  }

  return "just now";
}

// claymorphism: applied to src\lib\relative-time.ts
