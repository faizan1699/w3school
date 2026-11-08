export interface PublicQuizQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface PublicQuiz {
  title: string;
  questions: PublicQuizQuestion[];
}

export interface QuizAttemptResult {
  attemptId: string;
  correctCount: number;
  totalQuestions: number;
  score: number;
  passed: boolean;
  review: QuizAnswerReview[];
}

export interface QuizAnswerReview {
  id: string;
  correctIndex: number;
}

export interface QuizAttemptSummary {
  attemptId: string;
  language: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  attemptedAt: string;
}
