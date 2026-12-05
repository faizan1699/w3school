export function sortBy<T>(
  items: readonly T[],
  selector: (item: T) => number | string,
  direction: "asc" | "desc" = "asc",
): T[] {
  const result = [...items];
  result.sort((a, b) => {
    const valueA = selector(a);
    const valueB = selector(b);
    if (valueA < valueB) {
      return direction === "asc" ? -1 : 1;
    }
    if (valueA > valueB) {
      return direction === "asc" ? 1 : -1;
    }
    return 0;
  });
  return result;
}

// claymorphism: applied to src\lib\sort-by.ts
