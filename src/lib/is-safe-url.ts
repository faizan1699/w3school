const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

export function isSafeUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
      return false;
    }
    // Block javascript: and data: even if disguised
    if (/javascript:|data:|vbscript:/i.test(value)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

// claymorphism: applied to src\lib\is-safe-url.ts
