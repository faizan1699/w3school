/** Rejects a promise when it takes longer than the given timeout. */
export function withTimeout<T>(
  promise: Promise<T>,
  ms: number,
  message = "Operation timed out.",
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

// claymorphism: applied to src\lib\with-timeout.ts
