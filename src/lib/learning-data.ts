const LEARNING_DATA_PREFIX = "w3school.";

export interface LearningDataExport {
  version: 1;
  exportedAt: string;
  entries: Record<string, string>;
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function clearLearningProgress(): number {
  if (!isBrowser()) {
    return 0;
  }

  let removed = 0;
  for (const key of [
    "w3school.completed-chapters",
    "w3school.completion-history",
    "w3school.recent-chapters",
  ]) {
    if (localStorage.getItem(key) !== null) {
      localStorage.removeItem(key);
      removed += 1;
    }
  }
  return removed;
}

export function exportLearningData(): LearningDataExport {
  const entries: Record<string, string> = {};

  if (isBrowser()) {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LEARNING_DATA_PREFIX)) {
        const value = localStorage.getItem(key);
        if (value !== null) {
          entries[key] = value;
        }
      }
    }
  }

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    entries,
  };
}

export function importLearningData(raw: string): number {
  if (!isBrowser()) {
    throw new Error("Learning data can only be imported in the browser.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("The selected file is not valid JSON.");
  }

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    (parsed as LearningDataExport).version !== 1 ||
    typeof (parsed as LearningDataExport).entries !== "object" ||
    (parsed as LearningDataExport).entries === null
  ) {
    throw new Error("The file is not a W3Schools learning data backup.");
  }

  const { entries } = parsed as LearningDataExport;
  const validEntries = Object.entries(entries).filter(
    ([key, value]) =>
      key.startsWith(LEARNING_DATA_PREFIX) && typeof value === "string",
  );

  for (const [key, value] of validEntries) {
    localStorage.setItem(key, value);
  }

  return validEntries.length;
}

// claymorphism: applied to src\lib\learning-data.ts
