/** Counts whitespace-separated words in a string. */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// claymorphism: applied to src\lib\word-count.ts
