const QUIZ_DRAFT_KEY = "w3school.quiz-draft";
const MAX_DRAFT_AGE_MS = 12 * 60 * 60 * 1000;

interface StoredQuizDraft {
  language: string;
  answers: Record<string, number>;
  updatedAt: number;
}

interface QuizDraftQuestion {
  id: string;
  options: string[];
}

export function readQuizDraft(
  language: string,
  questions: QuizDraftQuestion[],
): Record<string, number> | null {
  try {
    const raw = localStorage.getItem(QUIZ_DRAFT_KEY);
    if (!raw) {
      return null;
    }

    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("language" in parsed) ||
      parsed.language !== language ||
      !("answers" in parsed) ||
      typeof parsed.answers !== "object" ||
      parsed.answers === null ||
      !("updatedAt" in parsed) ||
      typeof parsed.updatedAt !== "number" ||
      Date.now() - parsed.updatedAt > MAX_DRAFT_AGE_MS
    ) {
      clearQuizDraft();
      return null;
    }

    const validAnswers: Record<string, number> = {};
    for (const [questionId, answer] of Object.entries(parsed.answers)) {
      const question = questions.find((item) => item.id === questionId);
      if (
        !question ||
        typeof answer !== "number" ||
        !Number.isInteger(answer) ||
        answer < 0 ||
        answer >= question.options.length
      ) {
        continue;
      }
      validAnswers[questionId] = answer;
    }

    return Object.keys(validAnswers).length > 0 ? validAnswers : null;
  } catch {
    return null;
  }
}

export function writeQuizDraft(
  language: string,
  answers: Record<string, number>,
): void {
  try {
    const draft: StoredQuizDraft = {
      language,
      answers,
      updatedAt: Date.now(),
    };
    localStorage.setItem(QUIZ_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Draft saving is a convenience; private browsing may block storage.
  }
}

export function clearQuizDraft(): void {
  try {
    localStorage.removeItem(QUIZ_DRAFT_KEY);
  } catch {
    // Ignore unavailable storage.
  }
}
