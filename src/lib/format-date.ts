export function formatDate(
  input: string | number | Date,
  locale = "en-US",
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    throw new Error("formatDate: invalid date input.");
  }
  return new Intl.DateTimeFormat(
    locale,
    options ?? { year: "numeric", month: "short", day: "numeric" },
  ).format(date);
}

// claymorphism: applied to src\lib\format-date.ts
