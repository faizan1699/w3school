import type { LearningCategory, LearningLevel } from "@/types/tutorial";

export type ExistingLanguageMetadata = {
  category: LearningCategory;
  level: LearningLevel;
  advancedTopics: string[];
  extraChapter: boolean;
};

export const EXISTING_LANGUAGE_METADATA: Record<string, ExistingLanguageMetadata> = {
  python: {
    category: "foundations",
    level: "Beginner",
    advancedTopics: ["Decorators", "Generators", "Context managers"],
    extraChapter: true,
  },
  r: {
    category: "data",
    level: "Beginner",
    advancedTopics: ["dplyr pipelines", "ggplot2", "Statistical workflows"],
    extraChapter: true,
  },
  javascript: {
    category: "web",
    level: "Beginner",
    advancedTopics: ["Closures", "Modules", "Async/await"],
    extraChapter: true,
  },
  html: {
    category: "web",
    level: "Beginner",
    advancedTopics: ["Semantic accessibility", "Forms", "Validation"],
    extraChapter: true,
  },
  css: {
    category: "web",
    level: "Beginner",
    advancedTopics: ["Grid", "Custom properties", "Container queries"],
    extraChapter: true,
  },
  sql: {
    category: "data",
    level: "Beginner",
    advancedTopics: ["CTEs", "Window functions", "Transactions"],
    extraChapter: true,
  },
  typescript: {
    category: "web",
    level: "Intermediate",
    advancedTopics: ["Generics", "Utility types", "Discriminated unions"],
    extraChapter: true,
  },
  cpp: {
    category: "systems",
    level: "Intermediate",
    advancedTopics: ["Smart pointers", "RAII", "Templates"],
    extraChapter: true,
  },
  java: {
    category: "systems",
    level: "Intermediate",
    advancedTopics: ["Streams", "Generics", "Records"],
    extraChapter: true,
  },
  go: {
    category: "systems",
    level: "Intermediate",
    advancedTopics: ["Goroutines", "Channels", "Context"],
    extraChapter: true,
  },
  rust: {
    category: "systems",
    level: "Intermediate",
    advancedTopics: ["Ownership", "Traits", "Result"],
    extraChapter: true,
  },
  c: {
    category: "systems",
    level: "Beginner",
    advancedTopics: ["Pointers", "Structs", "Dynamic memory"],
    extraChapter: true,
  },
  csharp: {
    category: "systems",
    level: "Intermediate",
    advancedTopics: ["LINQ", "Async/await", "Records"],
    extraChapter: true,
  },
  php: {
    category: "web",
    level: "Intermediate",
    advancedTopics: ["Namespaces", "Composer", "PDO"],
    extraChapter: true,
  },
  ruby: {
    category: "web",
    level: "Intermediate",
    advancedTopics: ["Blocks", "Modules", "Error handling"],
    extraChapter: true,
  },
  kotlin: {
    category: "mobile",
    level: "Intermediate",
    advancedTopics: ["Null safety", "Data classes", "Coroutines"],
    extraChapter: true,
  },
  swift: {
    category: "mobile",
    level: "Intermediate",
    advancedTopics: ["Optionals", "Protocols", "Async/await"],
    extraChapter: true,
  },
};
