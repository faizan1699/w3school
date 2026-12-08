import type {
  CodeDiagnosticDto,
  CodeDiagnosticSeverity,
  CodeWorkerLogDto,
} from "@/dto/code.dto";

export function positionAt(
  source: string,
  index: number,
): { line: number; column: number } {
  const clamped = Math.max(0, Math.min(index, source.length));
  const before = source.slice(0, clamped);
  const lastBreak = before.lastIndexOf("\n");
  return {
    line: before.split("\n").length,
    column: clamped - lastBreak,
  };
}

export function makeDiagnostic(
  severity: CodeDiagnosticSeverity,
  message: string,
  source: string,
  index: number,
  hint?: string,
): CodeDiagnosticDto {
  return {
    severity,
    message,
    ...positionAt(source, index),
    hint,
  };
}

export function dedupeDiagnostics(
  diagnostics: CodeDiagnosticDto[],
): CodeDiagnosticDto[] {
  const seen = new Set<string>();
  return diagnostics.filter((diagnostic) => {
    const key = `${diagnostic.severity}|${diagnostic.message}|${diagnostic.line ?? ""}|${diagnostic.column ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function extractRuntimeLocation(
  stack?: string,
): { line?: number; column?: number } {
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

export function formatWorkerLogs(logs: CodeWorkerLogDto[]): string {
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

export function normalizeOutput(value: string): string {
  return value.replace(/\r\n/g, "\n").trim();
}
