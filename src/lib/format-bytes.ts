const UNITS = ["B", "KB", "MB", "GB", "TB"] as const;

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes < 0 || !Number.isFinite(bytes)) {
    throw new Error("formatBytes: requires a non-negative finite value.");
  }
  if (bytes === 0) {
    return "0 B";
  }

  const index = Math.min(
    UNITS.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024)),
  );
  const value = bytes / 1024 ** index;
  return `${value.toFixed(decimals)} ${UNITS[index]}`;
}

// claymorphism: applied to src\lib\format-bytes.ts
