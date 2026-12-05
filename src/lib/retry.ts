export async function retry<T>(
  fn: () => Promise<T>,
  attempts = 3,
  delayMs = 200,
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Retry failed.");
}

// claymorphism: applied to src\lib\retry.ts
