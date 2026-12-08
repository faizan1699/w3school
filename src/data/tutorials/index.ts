import { Chapter } from "@/types/tutorial";
import { PYTHON_CHAPTERS } from "./python";
import { JAVASCRIPT_CHAPTERS } from "./javascript";
import { HTML_CHAPTERS } from "./html";
import { CSS_CHAPTERS } from "./css";
import { SQL_CHAPTERS } from "./sql";
import { TYPESCRIPT_CHAPTERS } from "./typescript";
import { CPP_CHAPTERS } from "./cpp";
import { JAVA_CHAPTERS } from "./java";
import { GO_CHAPTERS } from "./go";
import { RUST_CHAPTERS } from "./rust";
import { C_CHAPTERS } from "./c";
import { CSHARP_CHAPTERS } from "./csharp";
import { PHP_CHAPTERS } from "./php";
import { RUBY_CHAPTERS } from "./ruby";
import { KOTLIN_CHAPTERS } from "./kotlin";
import { SWIFT_CHAPTERS } from "./swift";
import { R_CHAPTERS } from "./r";
import { BASH_CHAPTERS, POWERSHELL_CHAPTERS } from "./tooling";
import { NODE_CHAPTERS, REACT_CHAPTERS } from "./web-paths";
import { MONGODB_CHAPTERS } from "./data-paths";
import {
  ARTIFICIAL_INTELLIGENCE_CHAPTERS,
  MACHINE_LEARNING_CHAPTERS,
} from "./ml-ai-paths";
import { LLM_ENGINEERING_CHAPTERS } from "./llm-path";
import { ADVANCED_CHAPTERS_BY_LANGUAGE } from "./advanced";

const BASE_TUTORIALS_BY_LANGUAGE: Record<string, Chapter[]> = {
  python: PYTHON_CHAPTERS,
  javascript: JAVASCRIPT_CHAPTERS,
  html: HTML_CHAPTERS,
  css: CSS_CHAPTERS,
  sql: SQL_CHAPTERS,
  typescript: TYPESCRIPT_CHAPTERS,
  cpp: CPP_CHAPTERS,
  java: JAVA_CHAPTERS,
  go: GO_CHAPTERS,
  rust: RUST_CHAPTERS,
  c: C_CHAPTERS,
  csharp: CSHARP_CHAPTERS,
  php: PHP_CHAPTERS,
  ruby: RUBY_CHAPTERS,
  kotlin: KOTLIN_CHAPTERS,
  swift: SWIFT_CHAPTERS,
  r: R_CHAPTERS,
  bash: BASH_CHAPTERS,
  powershell: POWERSHELL_CHAPTERS,
  react: REACT_CHAPTERS,
  node: NODE_CHAPTERS,
  mongodb: MONGODB_CHAPTERS,
  "machine-learning": MACHINE_LEARNING_CHAPTERS,
  "artificial-intelligence": ARTIFICIAL_INTELLIGENCE_CHAPTERS,
  "llm-engineering": LLM_ENGINEERING_CHAPTERS,
};

export const TUTORIALS_BY_LANGUAGE: Record<string, Chapter[]> =
  Object.fromEntries(
    Object.entries(BASE_TUTORIALS_BY_LANGUAGE).map(([language, chapters]) => {
      const advancedChapter = ADVANCED_CHAPTERS_BY_LANGUAGE[language];
      return [
        language,
        advancedChapter ? [...chapters, advancedChapter] : chapters,
      ];
    }),
  );

export {
  PYTHON_CHAPTERS,
  JAVASCRIPT_CHAPTERS,
  HTML_CHAPTERS,
  CSS_CHAPTERS,
  SQL_CHAPTERS,
  TYPESCRIPT_CHAPTERS,
  CPP_CHAPTERS,
  JAVA_CHAPTERS,
  GO_CHAPTERS,
  RUST_CHAPTERS,
  C_CHAPTERS,
  CSHARP_CHAPTERS,
  PHP_CHAPTERS,
  RUBY_CHAPTERS,
  KOTLIN_CHAPTERS,
  SWIFT_CHAPTERS,
  R_CHAPTERS,
  BASH_CHAPTERS,
  POWERSHELL_CHAPTERS,
  REACT_CHAPTERS,
  NODE_CHAPTERS,
  MONGODB_CHAPTERS,
  MACHINE_LEARNING_CHAPTERS,
  ARTIFICIAL_INTELLIGENCE_CHAPTERS,
  LLM_ENGINEERING_CHAPTERS,
};
