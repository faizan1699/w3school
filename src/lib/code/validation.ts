import type { CodeDiagnosticDto } from "@/dto/code.dto";
import { normalizeCodeLanguage } from "./constants";
import { checkDelimiters } from "./delimiters";
import { checkHtmlTags } from "./html";
import {
  checkCommonMistakes,
  checkConsoleMethods,
  checkJavaScriptSyntax,
  checkPython,
  checkSql,
} from "./language-rules";
import { dedupeDiagnostics } from "./utils";

export function validateCode(
  language: string,
  code: string,
): CodeDiagnosticDto[] {
  const normalized = normalizeCodeLanguage(language);
  if (!code.trim()) {
    return [
      {
        severity: "error",
        message: "The editor is empty. Write some code first.",
        line: 1,
        column: 1,
      },
    ];
  }

  const diagnostics: CodeDiagnosticDto[] = [
    ...(normalized === "html"
      ? checkHtmlTags(code)
      : checkDelimiters(normalized, code)),
    ...checkConsoleMethods(normalized, code),
    ...checkCommonMistakes(normalized, code),
  ];

  if (normalized === "javascript") {
    diagnostics.push(...checkJavaScriptSyntax(code));
  }
  if (normalized === "python") {
    diagnostics.push(...checkPython(code));
  }
  if (normalized === "sql") {
    diagnostics.push(...checkSql(code));
  }

  return dedupeDiagnostics(diagnostics);
}
