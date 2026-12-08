import type { CodeDiagnosticDto } from "@/dto/code.dto";
import {
  CONSOLE_HINTS,
  JS_BASED_LANGUAGES,
  JS_CONSOLE_METHODS,
  languageLabel,
} from "./constants";
import { makeDiagnostic } from "./utils";

function editDistance(first: string, second: string): number {
  const rows = first.length + 1;
  const columns = second.length + 1;
  const matrix: number[][] = Array.from({ length: rows }, () =>
    Array<number>(columns).fill(0),
  );

  for (let row = 0; row < rows; row += 1) matrix[row][0] = row;
  for (let column = 0; column < columns; column += 1) {
    matrix[0][column] = column;
  }

  for (let row = 1; row < rows; row += 1) {
    for (let column = 1; column < columns; column += 1) {
      const cost = first[row - 1] === second[column - 1] ? 0 : 1;
      matrix[row][column] = Math.min(
        matrix[row - 1][column] + 1,
        matrix[row][column - 1] + 1,
        matrix[row - 1][column - 1] + cost,
      );
    }
  }

  return matrix[rows - 1][columns - 1];
}

function closestMatch(value: string, options: readonly string[]): string | null {
  const normalizedValue = value.toLowerCase();
  for (const option of options) {
    if (normalizedValue.includes(option.toLowerCase())) return option;
  }

  let best: string | null = null;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const option of options) {
    const distance = editDistance(value.toLowerCase(), option.toLowerCase());
    if (distance < bestDistance) {
      best = option;
      bestDistance = distance;
    }
  }
  return bestDistance <= 3 ? best : null;
}

export function checkConsoleMethods(
  language: string,
  source: string,
): CodeDiagnosticDto[] {
  if (!JS_BASED_LANGUAGES.has(language)) return [];

  const diagnostics: CodeDiagnosticDto[] = [];
  const allowed = new Set<string>(JS_CONSOLE_METHODS);
  const pattern = /console\s*\.\s*([A-Za-z_$][\w$]*)/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(source)) !== null) {
    const method = match[1];
    if (allowed.has(method)) continue;

    const suggestion = closestMatch(method, JS_CONSOLE_METHODS);
    diagnostics.push(
      makeDiagnostic(
        "error",
        `Unknown console method "${method}".`,
        source,
        match.index + match[0].indexOf(method),
        suggestion
          ? `Did you mean console.${suggestion}()?`
          : "Use console.log(), console.warn(), console.error(), or console.info().",
      ),
    );
  }

  return diagnostics;
}

export function checkJavaScriptSyntax(source: string): CodeDiagnosticDto[] {
  try {
    // Compile only. The worker actually executes the code later.
    new Function(source);
    return [];
  } catch (error) {
    if (
      error instanceof EvalError &&
      /unsafe-eval|Content Security Policy/i.test(error.message)
    ) {
      return [];
    }

    const message = error instanceof Error ? error.message : String(error);
    const hint = /await/i.test(message)
      ? "Top-level await is not supported here. Wrap it in an async function."
      : /import|export/i.test(message)
        ? "Imports and exports are not supported in this browser runner. Use plain JavaScript."
        : "Check the syntax near this line.";

    return [
      {
        severity: "error",
        message: message || "JavaScript syntax error.",
        line: 1,
        column: 1,
        hint,
      },
    ];
  }
}

export function checkPython(source: string): CodeDiagnosticDto[] {
  const diagnostics: CodeDiagnosticDto[] = [];
  const lines = source.split("\n");

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;

    if (/^print\s+[^(=]/.test(trimmed)) {
      diagnostics.push({
        severity: "error",
        message: "Python 3 requires parentheses around print arguments.",
        line: index + 1,
        column: line.indexOf("print") + 1,
        hint: 'Write print("Hello") instead of print "Hello".',
      });
    }

    if (/\belse\s+if\b/.test(trimmed)) {
      diagnostics.push({
        severity: "error",
        message: 'Python uses "elif", not "else if".',
        line: index + 1,
        column: line.indexOf("else") + 1,
        hint: "Rewrite the condition as elif condition:.",
      });
    }

    if (
      /^(def|class)\s+/.test(trimmed) &&
      !trimmed.endsWith(":") &&
      !trimmed.endsWith("\\") &&
      !trimmed.includes(": ")
    ) {
      diagnostics.push({
        severity: "warning",
        message: "Python function and class blocks usually end with a colon (:).",
        line: index + 1,
        column: line.indexOf(trimmed) + 1,
        hint: "Add a colon at the end of the definition line.",
      });
    }
  });

  return diagnostics;
}

export function checkSql(source: string): CodeDiagnosticDto[] {
  const withoutComments = source
    .replace(/--.*$/gm, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .trim();

  if (!withoutComments) return [];

  if (
    !/^(select|insert|update|delete|create|alter|drop|with|explain|pragma|begin|commit|rollback)\b/i.test(
      withoutComments,
    )
  ) {
    return [
      makeDiagnostic(
        "error",
        "SQL statements should start with a SQL keyword such as SELECT, INSERT, UPDATE, DELETE, or CREATE.",
        source,
        Math.max(0, source.indexOf(withoutComments)),
        "Remove stray characters before the first SQL keyword.",
      ),
    ];
  }

  return [];
}

export function checkCommonMistakes(
  language: string,
  source: string,
): CodeDiagnosticDto[] {
  const hint = CONSOLE_HINTS[language];
  if (!hint || !/\bconsole\s*\.\s*[A-Za-z_$]/.test(source)) return [];

  const index = source.search(/\bconsole\s*\./);
  return [
    makeDiagnostic(
      "error",
      `console.log-style calls are not valid ${languageLabel(language)} syntax.`,
      source,
      index < 0 ? 0 : index,
      hint,
    ),
  ];
}
