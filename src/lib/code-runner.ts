import type {
  CodeDiagnosticDto,
  CodeRunResultDto,
  RunCodeOptionsDto,
} from "@/dto/code.dto";
import { languageLabel, normalizeCodeLanguage } from "./code/constants";
import { runJavaScriptInWorker } from "./code/executor";
import {
  extractRuntimeLocation,
  formatWorkerLogs,
  normalizeOutput,
} from "./code/utils";
import { validateCode } from "./code/validation";

export type {
  CodeDiagnosticDto as CodeDiagnostic,
  CodeRunResultDto as CodeRunResult,
  CodeRunStatus,
  RunCodeOptionsDto as RunCodeOptions,
} from "@/dto/code.dto";
export { CODE_LANGUAGE_LABELS, normalizeCodeLanguage } from "./code/constants";
export { validateCode } from "./code/validation";

export async function runCode({
  language,
  code,
  expectedOutput,
  timeoutMs = 3000,
  execute = true,
}: RunCodeOptionsDto): Promise<CodeRunResultDto> {
  const normalized = normalizeCodeLanguage(language);
  const diagnostics = validateCode(normalized, code);
  const errors = diagnostics.filter(
    (diagnostic) => diagnostic.severity === "error",
  );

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
    const result = await runJavaScriptInWorker(code, timeoutMs);
    const runtimeDiagnostics: CodeDiagnosticDto[] = [...diagnostics];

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
          message:
            "The code ran without console output, but this lesson expects output.",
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
