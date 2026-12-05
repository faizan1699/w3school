/** Shortens text to maxLength, appending an ellipsis when needed. */
export function truncate(text: string, maxLength: number): string {
  if (maxLength < 1) {
    throw new Error("truncate: maxLength must be at least 1.");
  }
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, Math.max(0, maxLength - 1)).trimEnd()}…`;
}

// claymorphism: applied to src\lib\truncate.ts
