const WORDS_PER_MINUTE = 200;

export function estimateReadingMinutes(
  text: string,
  wordsPerMinute = WORDS_PER_MINUTE,
): number {
  if (wordsPerMinute <= 0) {
    throw new Error("estimateReadingMinutes: wordsPerMinute must be positive.");
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

// claymorphism: applied to src\lib\reading-time.ts
