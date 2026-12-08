import type { Chapter } from "@/types/tutorial";
import {
  JAVASCRIPT_ADVANCED,
  PYTHON_ADVANCED,
  R_ADVANCED,
} from "./advanced-foundations";
import {
  CSS_ADVANCED,
  HTML_ADVANCED,
  SQL_ADVANCED,
  TYPESCRIPT_ADVANCED,
} from "./advanced-web";
import {
  C_ADVANCED,
  CPP_ADVANCED,
  CSHARP_ADVANCED,
  GO_ADVANCED,
  JAVA_ADVANCED,
} from "./advanced-systems-a";
import {
  KOTLIN_ADVANCED,
  PHP_ADVANCED,
  RUBY_ADVANCED,
  RUST_ADVANCED,
  SWIFT_ADVANCED,
} from "./advanced-systems-b";

export const ADVANCED_CHAPTERS_BY_LANGUAGE: Record<string, Chapter> = {
  python: PYTHON_ADVANCED,
  r: R_ADVANCED,
  javascript: JAVASCRIPT_ADVANCED,
  html: HTML_ADVANCED,
  css: CSS_ADVANCED,
  sql: SQL_ADVANCED,
  typescript: TYPESCRIPT_ADVANCED,
  c: C_ADVANCED,
  cpp: CPP_ADVANCED,
  csharp: CSHARP_ADVANCED,
  java: JAVA_ADVANCED,
  go: GO_ADVANCED,
  rust: RUST_ADVANCED,
  php: PHP_ADVANCED,
  ruby: RUBY_ADVANCED,
  kotlin: KOTLIN_ADVANCED,
  swift: SWIFT_ADVANCED,
};
