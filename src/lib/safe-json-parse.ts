export function safeJsonParse<T = unknown>(
  text: string,
): { value: T | null; error: Error | null } {
  try {
    return { value: JSON.parse(text) as T, error: null };
  } catch (error) {
    return {
      value: null,
      error: error instanceof Error ? error : new Error("JSON parse failed."),
    };
  }
}

// claymorphism: applied to src\lib\safe-json-parse.ts
