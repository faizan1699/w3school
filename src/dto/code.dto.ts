export type CodeDiagnosticSeverity = "error" | "warning" | "info";

export interface CodeDiagnosticDto {
  severity: CodeDiagnosticSeverity;
  message: string;
  line?: number;
  column?: number;
  hint?: string;
}

export type CodeRunStatus = "success" | "error" | "timeout" | "static";

export interface CodeRunResultDto {
  status: CodeRunStatus;
  output: string;
  diagnostics: CodeDiagnosticDto[];
  durationMs: number;
  executed: boolean;
}

export interface RunCodeOptionsDto {
  language: string;
  code: string;
  expectedOutput?: string;
  timeoutMs?: number;
  execute?: boolean;
}

export interface CodeWorkerLogDto {
  method: string;
  text: string;
}

export interface CodeWorkerErrorDto {
  name?: string;
  message?: string;
  stack?: string;
}

export interface CodeWorkerResultDto {
  logs: CodeWorkerLogDto[];
  error?: CodeWorkerErrorDto;
  durationMs: number;
  timedOut?: boolean;
}
