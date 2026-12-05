/** Returns the start of the week for the given date. */
export function startOfWeek(
  date: Date,
  weekStartsOn: 0 | 1 = 1,
): Date {
  const day = date.getDay();
  const diff = (day - weekStartsOn + 7) % 7;
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() - diff,
  );
}

// claymorphism: applied to src\lib\start-of-week.ts
