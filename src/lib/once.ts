export function once<Args extends unknown[], Result>(
  fn: (...args: Args) => Result,
): (...args: Args) => Result | undefined {
  let called = false;
  let result: Result | undefined;

  return (...args: Args) => {
    if (called) {
      return result;
    }
    called = true;
    result = fn(...args);
    return result;
  };
}

// claymorphism: applied to src\lib\once.ts
