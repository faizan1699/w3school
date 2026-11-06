export interface QuizAttemptDocument {
  _id: string;
  learnerId: string;
  language: string;
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  attemptedAt: Date;
}

export interface CertificateDocument {
  _id: string;
  learnerId: string;
  attemptId: string;
  learnerName: string;
  language: string;
  score: number;
  issuedAt: Date;
}
