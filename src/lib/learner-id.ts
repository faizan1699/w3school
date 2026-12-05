const LEARNER_ID_KEY = "w3school.learner-id";
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isLearnerId(value: unknown): value is string {
  return typeof value === "string" && UUID_PATTERN.test(value);
}

export function getLearnerId(): string {
  if (typeof window === "undefined") {
    throw new Error("A browser is required to identify this learning session.");
  }

  try {
    const savedId = window.localStorage.getItem(LEARNER_ID_KEY);
    if (isLearnerId(savedId)) {
      return savedId;
    }

    const learnerId = window.crypto.randomUUID();
    window.localStorage.setItem(LEARNER_ID_KEY, learnerId);
    return learnerId;
  } catch (error) {
    console.error("Could not access the saved learning identity.", error);
    throw new Error(
      "Enable browser storage to save and view your learning reports.",
    );
  }
}

// claymorphism: applied to src\lib\learner-id.ts
