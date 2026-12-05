export function formatDuration(totalMs: number): string {
  if (totalMs < 0 || !Number.isFinite(totalMs)) {
    throw new Error("formatDuration: requires a non-negative finite value.");
  }

  const totalSeconds = Math.floor(totalMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
  }
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

// claymorphism: applied to src\lib\format-duration.ts
