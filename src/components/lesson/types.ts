export interface LessonTemplateSection {
  id: string;
  heading: string;
  language: string;
  instructions: string[];
  code?: string;
  title?: string;
  description?: string;
  output?: string;
  notes?: string[];
  exercise?: {
    question: string;
    codeSnippet: string;
    correctAnswer: string;
    hint?: string;
  };
}

export interface LessonTemplateContent {
  language: string;
  languageName: string;
  slug: string;
  title: string;
  summary: string;
  readingMinutes: number;
  sections: LessonTemplateSection[];
}
