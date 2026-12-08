export interface Chapter {
  id: string;
  slug: string;
  title: string;
  section: string;
  summary: string;
  content: {
    heading: string;
    description: string[];
    syntax?: string;
    example?: {
      title: string;
      description?: string;
      code: string;
      output?: string;
    };
    notes?: string[];
    exercise?: {
      question: string;
      codeSnippet: string;
      correctAnswer: string;
      hint: string;
    };
  }[];
}

export type LearningCategory =
  | "foundations"
  | "web"
  | "systems"
  | "mobile"
  | "data"
  | "ai"
  | "tooling";

export type LearningLevel = "Beginner" | "Intermediate" | "Advanced";

export interface LanguageInfo {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  status: "completed" | "in_progress" | "queued";
  badge?: string;
  defaultChapter: string;
  chaptersCount: number;
  category?: LearningCategory;
  level?: LearningLevel;
  advancedTopics?: string[];
}
