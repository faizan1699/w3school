export function sanitizeSearch(value: string, maxLength = 100): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, maxLength);
}

// claymorphism: applied to src\lib\sanitize-search.ts
