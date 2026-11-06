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

export const TUTORIALS_BY_LANGUAGE: Record<string, Chapter[]> = {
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
};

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
};
