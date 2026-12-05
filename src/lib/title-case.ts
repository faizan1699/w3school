/** Converts text to title case while keeping single spacing. */
export function titleCase(text: string): string {
  return text
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

// claymorphism: applied to src\lib\title-case.ts
