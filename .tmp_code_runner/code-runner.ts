export type CodeDiagnosticSeverity = "error" | "warning" | "info";

export interface CodeDiagnostic {
  severity: CodeDiagnosticSeverity;
  message: string;
  line?: number;
  column?: number;
  hint?: string;
}

export type CodeRunStatus = "success" | "error" | "timeout" | "static";

export interface CodeRunResult {
  status: CodeRunStatus;
  output: string;
  diagnostics: CodeDiagnostic[];
  durationMs: number;
  executed: boolean;
}

export interface RunCodeOptions {
  language: string;
  code: string;
  expectedOutput?: string;
  timeoutMs?: number;
  execute?: boolean;
}

interface WorkerLog {
  method: string;
  text: string;
}

interface WorkerError {
  name?: string;
  message?: string;
  stack?: string;
}

interface WorkerResult {
  logs: WorkerLog[];
  error?: WorkerError;
  durationMs: number;
  timedOut?: boolean;
}

const JS_CONSOLE_METHODS = [
  "assert",
  "clear",
  "count",
  "countReset",
  "debug",
  "dir",
  "dirxml",
  "error",
  "group",
  "groupCollapsed",
  "groupEnd",
  "info",
  "log",
  "table",
  "time",
  "timeEnd",
  "timeLog",
  "trace",
  "warn",
] as const;

const JS_BASED_LANGUAGES = new Set([
  "javascript",
  "typescript",
  "react",
  "node",
]);

const LANGUAGE_ALIASES: Record<string, string> = {
  js: "javascript",
  ts: "typescript",
  py: "python",
  rb: "ruby",
  sh: "bash",
  shell: "bash",
  ps1: "powershell",
  pwsh: "powershell",
  "c++": "cpp",
  "c#": "csharp",
  nodejs: "node",
  reactjs: "react",
  mongodb: "mongodb",
  mongo: "mongodb",
  ml: "machine-learning",
  ai: "artificial-intelligence",
  llm: "llm-engineering",
};

export const CODE_LANGUAGE_LABELS: Record<string, string> = {
  javascript: "JavaScript",
  typescript: "TypeScript",
  python: "Python",
  html: "HTML",
  css: "CSS",
  sql: "SQL",
  cpp: "C++",
  java: "Java",
  c: "C",
  csharp: "C#",
  go: "Go",
  rust: "Rust",
  php: "PHP",
  ruby: "Ruby",
  kotlin: "Kotlin",
  swift: "Swift",
  r: "R",
  bash: "Bash",
  powershell: "PowerShell",
  react: "React",
  node: "Node.js",
  mongodb: "MongoDB",
  "machine-learning": "Machine Learning",
  "artificial-intelligence": "Artificial Intelligence",
  "llm-engineering": "LLM Engineering",
};

const CONSOLE_HINTS: Record<string, string> = {
  python: "Python uses print(...) instead of console.log(...).",
  java: "Java uses System.out.println(...) instead of console.log(...).",
  cpp: "C++ uses std::cout << ... << std::endl; instead of console.log(...).",
  c: "C uses printf(...) instead of console.log(...).",
  csharp: "C# uses Console.WriteLine(...) instead of console.log(...).",
  go: "Go uses fmt.Println(...) instead of console.log(...).",
  rust: "Rust uses println!(...) instead of console.log(...).",
  php: "PHP uses echo ...; instead of console.log(...).",
  ruby: "Ruby uses puts ... instead of console.log(...).",
  kotlin: "Kotlin uses println(...) instead of console.log(...).",
  swift: "Swift uses print(...) instead of console.log(...).",
  r: "R uses print(...) instead of console.log(...).",
  sql: "SQL does not have console.log(). Start with a SQL statement such as SELECT.",
  css: "CSS uses declarations such as color: red; instead of console.log(...).",
  bash: "Bash uses echo ... instead of console.log(...).",
  powershell: "PowerShell uses Write-Output ... instead of console.log(...).",
  mongodb: "MongoDB shell uses db.collection.find(...) instead of console.log(...).",
};

export function normalizeCodeLanguage(language: string): string {
  const normalized = language.trim().toLowerCase();
  return LANGUAGE_ALIASES[normalized] ?? normalized;
}

function languageLabel(language: string): string {
  return CODE_LANGUAGE_LABELS[language] ?? language;
}

function positionAt(source: string, index: number): { line: number; column: number } {
  const clamped = Math.max(0, Math.min(index, source.length));
  const before = source.slice(0, clamped);
  const lastBreak = before.lastIndexOf("\n");
  return {
    line: before.split("\n").length,
    column: clamped - lastBreak,
  };
}

function makeDiagnostic(
  severity: CodeDiagnosticSeverity,
  message: string,
  source: string,
  index: number,
  hint?: string,
): CodeDiagnostic {
  return {
    severity,
    message,
    ...positionAt(source, index),
    hint,
  };
}

function lineCommentTokens(language: string): string[] {
  if (language === "sql") return ["--"];
  if (language === "python" || language === "ruby" || language === "r" || language === "bash") {
    return ["#"];
  }
  if (language === "powershell") return ["#"];
  if (language === "php") return ["//", "#"];
  if (
    [
      "javascript",
      "typescript",
      "react",
      "node",
      "java",
      "c",
      "cpp",
      "csharp",
      "go",
      "rust",
      "kotlin",
      "swift",
      "mongodb",
    ].includes(language)
  ) {
    return ["//"];
  }
  return [];
}

function supportsBlockComments(language: string): boolean {
  return [
    "javascript",
    "typescript",
    "react",
    "node",
    "java",
    "c",
    "cpp",
    "csharp",
    "go",
    "rust",
    "kotlin",
    "swift",
    "php",
    "css",
    "sql",
    "mongodb",
  ].includes(language);
}

function checkDelimiters(language: string, source: string): CodeDiagnostic[] {
  if (language === "html") {
    return checkHtmlTags(source);
  }

  const diagnostics: CodeDiagnostic[] = [];
  const lineComments = lineCommentTokens(language);
  const hasBlockComments = supportsBlockComments(language);
  const escapeCharacter = language === "powershell" ? "`" : "\\";
  const stack: Array<{ char: string; index: number }> = [];
  let quote: string | null = null;
  let quoteIndex = -1;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;
  let index = 0;

  while (index < source.length) {
    const character = source[index];
    const next = source[index + 1];

    if (inLineComment) {
      if (character === "\n") inLineComment = false;
      index += 1;
      continue;
    }

    if (inBlockComment) {
      if (character === "*" && next === "/") {
        inBlockComment = false;
        index += 2;
      } else {
        index += 1;
      }
      continue;
    }

    if (quote) {
      if (escaped) {
        escaped = false;
        index += 1;
        continue;
      }
      if (character === escapeCharacter) {
        escaped = true;
        index += 1;
        continue;
      }
      if (character === quote) {
        quote = null;
        quoteIndex = -1;
        index += 1;
        continue;
      }
      if (character === "\n" && quote !== "`") {
        diagnostics.push(
          makeDiagnostic(
            "error",
            "Unterminated string literal.",
            source,
            quoteIndex,
            "Add the missing closing quote before the end of the line.",
          ),
        );
        quote = null;
        quoteIndex = -1;
      }
      index += 1;
      continue;
    }

    if (
      language === "python" &&
      (source.startsWith('"""', index) || source.startsWith("'''", index))
    ) {
      const delimiter = source.slice(index, index + 3);
      const end = source.indexOf(delimiter, index + 3);
      if (end === -1) {
        diagnostics.push(
          makeDiagnostic(
            "error",
            "Unterminated triple-quoted string.",
            source,
            index,
            `Add the closing ${delimiter}.`,
          ),
        );
        break;
      }
      index = end + 3;
      continue;
    }

    const commentToken = lineComments.find((token) => source.startsWith(token, index));
    if (commentToken) {
      inLineComment = true;
      index += commentToken.length;
      continue;
    }

    if (hasBlockComments && character === "/" && next === "*") {
      inBlockComment = true;
      index += 2;
      continue;
    }

    if (character === '"' || character === "'" || character === "`") {
      quote = character;
      quoteIndex = index;
      index += 1;
      continue;
    }

    if (character === "(" || character === "{" || character === "[") {
      stack.push({ char: character, index });
      index += 1;
      continue;
    }

    if (character === ")" || character === "}" || character === "]") {
      const expectedOpen = character === ")" ? "(" : character === "}" ? "{" : "[";
      const open = stack.pop();
      if (!open) {
        diagnostics.push(
          makeDiagnostic(
            "error",
            `Unexpected closing "${character}" without a matching "${expectedOpen}".`,
            source,
            index,
            "Remove the extra closing symbol or add the missing opening symbol.",
          ),
        );
      } else if (open.char !== expectedOpen) {
        diagnostics.push(
          makeDiagnostic(
            "error",
            `Mismatched bracket: expected "${open.char === "(" ? ")" : open.char === "{" ? "}" : "]"}" to close "${open.char}", but found "${character}".`,
            source,
            index,
            "Check the brackets around this block.",
          ),
        );
      }
      index += 1;
      continue;
    }

    index += 1;
  }

  if (quote) {
    diagnostics.push(
      makeDiagnostic(
        "error",
        "Unterminated string literal.",
        source,
        quoteIndex,
        "Add the missing closing quote.",
      ),
    );
  }

  for (const open of stack.slice(-3)) {
    const closing = open.char === "(" ? ")" : open.char === "{" ? "}" : "]";
    diagnostics.push(
      makeDiagnostic(
        "error",
        `Missing closing "${closing}" for "${open.char}".`,
        source,
        open.index,
        "Close this block before the end of the file.",
      ),
    );
  }

  return diagnostics;
}

function checkHtmlTags(source: string): CodeDiagnostic[] {
  const diagnostics: CodeDiagnostic[] = [];
  const voidTags = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
  ]);
  const stack: Array<{ tag: string; index: number }> = [];
  const tagPattern = /<!--[\s\S]*?-->|<\s*\/?\s*([a-zA-Z][\w:-]*)([^<>]*?)\/?>/g;
  let match: RegExpExecArray | null;

  while ((match = tagPattern.exec(source)) !== null) {
    if (match[0].startsWith("<!--")) continue;

    const tag = match[1].toLowerCase();
    const raw = match[0];
    const isClosing = /^<\s*\//.test(raw);
    const isSelfClosing = /\/\s*>$/.test(raw);

    if (voidTags.has(tag) || isSelfClosing) continue;

    if (isClosing) {
      const open = stack.pop();
      if (!open) {
        diagnostics.push(
          makeDiagnostic(
            "error",
            `Closing tag </${tag}> has no matching opening tag.`,
            source,
            match.index,
            `Add <${tag}> before this closing tag or remove </${tag}>.`,
          ),
        );
      } else if (open.tag !== tag) {
        diagnostics.push(
          makeDiagnostic(
            "error",
            `Mismatched HTML tag: expected </${open.tag}> but found </${tag}>.`,
            source,
            match.index,
            "Close HTML tags in the same order you open them.",
          ),
        );
      }
    } else {
      stack.push({ tag, index: match.index });
    }
  }

  for (const open of stack.slice(-5)) {
    diagnostics.push(
      makeDiagnostic(
        "warning",
        `Opening tag <${open.tag}> is not closed.`,
        source,
        open.index,
        `Add </${open.tag}> when this element ends.`,
      ),
    );
  }

  return diagnostics;
}

function editDistance(first: string, second: string): number {
  const rows = first.length + 1;
  const columns = second.length + 1;
  const matrix: number[][] = Array.from({ length: rows }, () =>
    Array<number>(columns).fill(0),
  );

  for (let row = 0; row < rows; row += 1) matrix[row][0] = row;
  for (let column = 0; column < columns; column += 1) matrix[0][column] = column;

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

function checkConsoleMethods(language: string, source: string): CodeDiagnostic[] {
  if (!JS_BASED_LANGUAGES.has(language)) return [];

  const diagnostics: CodeDiagnostic[] = [];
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

function checkJavaScriptSyntax(source: string): CodeDiagnostic[] {
  try {
    // Compile only. The worker actually executes the code later.
    new Function(source);
    return [];
  } catch (error) {
    if (error instanceof EvalError && /unsafe-eval|Content Security Policy/i.test(error.message)) {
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

function checkPython(source: string): CodeDiagnostic[] {
  const diagnostics: CodeDiagnostic[] = [];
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

function checkSql(source: string): CodeDiagnostic[] {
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

function checkCommonMistakes(language: string, source: string): CodeDiagnostic[] {
  const diagnostics: CodeDiagnostic[] = [];
  const hint = CONSOLE_HINTS[language];
  if (hint && /\bconsole\s*\.\s*[A-Za-z_$]/.test(source)) {
    const index = source.search(/\bconsole\s*\./);
    diagnostics.push(
      makeDiagnostic(
        "error",
        `console.log-style calls are not valid ${languageLabel(language)} syntax.`,
        source,
        index < 0 ? 0 : index,
        hint,
      ),
    );
  }
  return diagnostics;
}

function dedupeDiagnostics(diagnostics: CodeDiagnostic[]): CodeDiagnostic[] {
  const seen = new Set<string>();
  return diagnostics.filter((diagnostic) => {
    const key = `${diagnostic.severity}|${diagnostic.message}|${diagnostic.line ?? ""}|${diagnostic.column ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function validateCode(language: string, code: string): CodeDiagnostic[] {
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

  const diagnostics: CodeDiagnostic[] = [
    ...checkDelimiters(normalized, code),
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

function extractRuntimeLocation(stack?: string): { line?: number; column?: number } {
  if (!stack) return {};
  const anonymous = stack.match(/<anonymous>:(\d+):(\d+)/);
  if (anonymous) {
    return { line: Number(anonymous[1]), column: Number(anonymous[2]) };
  }
  const virtualMachine = stack.match(/VM\d+:(\d+):(\d+)/);
  if (virtualMachine) {
    return { line: Number(virtualMachine[1]), column: Number(virtualMachine[2]) };
  }
  return {};
}

function formatWorkerLogs(logs: WorkerLog[]): string {
  return logs
    .map((log) => {
      if (log.method === "return") return `=> ${log.text}`;
      if (log.method === "warn") return `[warn] ${log.text}`;
      if (log.method === "error") return `[error] ${log.text}`;
      if (log.method === "info") return `[info] ${log.text}`;
      if (log.method === "debug") return `[debug] ${log.text}`;
      if (log.method === "group") return `▸ ${log.text}`;
      return log.text;
    })
    .join("\n");
}

function runJavaScript(code: string, timeoutMs: number): Promise<WorkerResult> {
  return new Promise((resolve) => {
    if (typeof Worker === "undefined") {
      resolve({
        logs: [],
        error: {
          name: "NotSupportedError",
          message: "Web Workers are not available in this browser.",
        },
        durationMs: 0,
      });
      return;
    }

    let settled = false;
    const worker = new Worker("/runners/js-runner.js");

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      worker.terminate();
      resolve({
        logs: [],
        error: {
          name: "TimeoutError",
          message: `Execution timed out after ${timeoutMs}ms. Check for infinite loops.`,
        },
        durationMs: timeoutMs,
        timedOut: true,
      });
    }, timeoutMs);

    const finish = (result: WorkerResult) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      worker.terminate();
      resolve(result);
    };

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data as
        | { type?: string; logs?: WorkerLog[]; error?: WorkerError; durationMs?: number }
        | undefined;
      if (!data || typeof data !== "object") return;

      if (data.type === "done") {
        finish({
          logs: Array.isArray(data.logs) ? data.logs : [],
          durationMs: Number(data.durationMs) || 0,
        });
      } else if (data.type === "error") {
        finish({
          logs: Array.isArray(data.logs) ? data.logs : [],
          error: data.error,
          durationMs: Number(data.durationMs) || 0,
        });
      }
    };

    worker.onerror = (event: ErrorEvent) => {
      finish({
        logs: [],
        error: {
          name: "WorkerError",
          message: event.message || "The code runner failed to start.",
        },
        durationMs: 0,
      });
    };

    worker.postMessage({ code });
  });
}

function normalizeOutput(value: string): string {
  return value.replace(/\r\n/g, "\n").trim();
}

export async function runCode({
  language,
  code,
  expectedOutput,
  timeoutMs = 3000,
  execute = true,
}: RunCodeOptions): Promise<CodeRunResult> {
  const normalized = normalizeCodeLanguage(language);
  const diagnostics = validateCode(normalized, code);
  const errors = diagnostics.filter((diagnostic) => diagnostic.severity === "error");

  if (errors.length > 0) {
    return {
      status: "error",
      output: "Code check failed. Fix the errors below and try again.",
      diagnostics,
      durationMs: 0,
      executed: false,
    };
  }

  if (!execute) {
    return {
      status: "static",
      output: "Code check passed. No code was executed.",
      diagnostics,
      durationMs: 0,
      executed: false,
    };
  }

  if (normalized === "javascript") {
    const result = await runJavaScript(code, timeoutMs);
    const runtimeDiagnostics = [...diagnostics];

    if (result.error) {
      runtimeDiagnostics.push({
        severity: "error",
        message: result.error.message || "The code threw an error.",
        ...extractRuntimeLocation(result.error.stack),
        hint:
          result.error.name === "TypeError"
            ? "Check that the function or property exists before calling it."
            : result.error.name === "ReferenceError"
              ? "A variable or function is used before it is defined."
              : "Read the error message and check the line shown.",
      });

      return {
        status: result.timedOut ? "timeout" : "error",
        output: formatWorkerLogs(result.logs),
        diagnostics: runtimeDiagnostics,
        durationMs: result.durationMs,
        executed: true,
      };
    }

    const output = result.logs.length
      ? formatWorkerLogs(result.logs)
      : "Code executed successfully without console output.";

    if (expectedOutput) {
      if (result.logs.length === 0) {
        runtimeDiagnostics.push({
          severity: "warning",
          message: "The code ran without console output, but this lesson expects output.",
          hint: `Expected output: ${expectedOutput}`,
        });
      } else if (normalizeOutput(output) !== normalizeOutput(expectedOutput)) {
        runtimeDiagnostics.push({
          severity: "warning",
          message: "Console output does not match the lesson's expected output.",
          hint: `Expected: ${expectedOutput}`,
        });
      }
    }

    return {
      status: "success",
      output,
      diagnostics: runtimeDiagnostics,
      durationMs: result.durationMs,
      executed: true,
    };
  }

  if (normalized === "html" || normalized === "css") {
    return {
      status: "static",
      output:
        normalized === "html"
          ? "HTML checked. Switch to Preview to render the markup in the browser."
          : "CSS checked. Switch to Preview to see the styles applied.",
      diagnostics,
      durationMs: 0,
      executed: false,
    };
  }

  return {
    status: "static",
    output: `Static check passed for ${languageLabel(normalized)}. This browser playground cannot compile or execute ${languageLabel(normalized)} code locally yet. Use the expected output below or run the code in a local environment.`,
    diagnostics,
    durationMs: 0,
    executed: false,
  };
}
