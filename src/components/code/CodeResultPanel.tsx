"use client";

import { Check, Copy, Download } from "lucide-react";
import { useCopy } from "@/hooks/useCopy";
import type { CodeDiagnosticDto } from "@/dto/code.dto";
import type { CodeResultPanelDto } from "@/dto/code-playground.dto";
import { AlertCircle, AlertTriangle, Info, Terminal, XCircle } from "lucide-react";

function diagnosticStyles(severity: CodeDiagnosticDto["severity"]): string {
  if (severity === "error") return "border-rose-200 bg-rose-50 text-rose-900";
  if (severity === "warning") return "border-amber-200 bg-amber-50 text-amber-900";
  return "border-sky-200 bg-sky-50 text-sky-900";
}

function diagnosticIcon(severity: CodeDiagnosticDto["severity"]) {
  if (severity === "error") return <AlertCircle className="h-4 w-4" />;
  if (severity === "warning") return <AlertTriangle className="h-4 w-4" />;
  return <Info className="h-4 w-4" />;
}

export default function CodeResultPanel({
  result,
  expectedOutput,
}: CodeResultPanelDto) {
  const { copied, copy } = useCopy();
  const { copied: copiedExpected, copy: copyExpected } = useCopy();
  const hasErrors = result.diagnostics.some(
    (diagnostic) => diagnostic.severity === "error",
  );

  function downloadOutput() {
    if (!result.output) {
      return;
    }
    const blob = new Blob([result.output], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "playground-output.txt";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      className="border-t border-[#282a35] bg-[#15202b] p-4 font-mono text-xs"
      aria-live="polite"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-gray-700 pb-2">
        <div className="flex items-center gap-2 text-gray-400">
          <Terminal className="h-4 w-4 text-[#04AA6D]" />
          <span className="font-semibold uppercase tracking-wider text-gray-300">
            Console / Result Output
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {result.output ? (
            <>
              <button
                type="button"
                onClick={() => void copy(result.output)}
                className="inline-flex items-center gap-1 rounded-full border border-gray-600 bg-gray-800/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gray-200 transition hover:border-emerald-500 hover:text-emerald-300"
              >
                {copied ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copied ? "Copied" : "Copy output"}
              </button>
              <button
                type="button"
                onClick={downloadOutput}
                className="inline-flex items-center gap-1 rounded-full border border-gray-600 bg-gray-800/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gray-200 transition hover:border-emerald-500 hover:text-emerald-300"
              >
                <Download className="h-3 w-3" />
                Download output
              </button>
            </>
          ) : null}
          {hasErrors ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-rose-200">
              <XCircle className="h-3 w-3" />
              Fix errors below
            </span>
          ) : null}
        </div>
      </div>

      {result.diagnostics.length > 0 ? (
        <ul className="mb-3 space-y-2">
          {result.diagnostics.map((diagnostic, index) => (
            <li
              key={`${diagnostic.severity}-${diagnostic.message}-${index}`}
              className={`rounded-xl border px-3 py-2 text-xs ${diagnosticStyles(
                diagnostic.severity,
              )}`}
            >
              <div className="flex flex-wrap items-center gap-2 font-bold">
                {diagnosticIcon(diagnostic.severity)}
                <span className="uppercase tracking-wide">
                  {diagnostic.severity}
                </span>
                {diagnostic.line ? (
                  <span className="rounded bg-white/60 px-1.5 py-0.5 font-mono text-[10px]">
                    Line {diagnostic.line}
                    {diagnostic.column ? `:${diagnostic.column}` : ""}
                  </span>
                ) : null}
              </div>
              <p className="mt-1 font-mono leading-relaxed">
                {diagnostic.message}
              </p>
              {diagnostic.hint ? (
                <p className="mt-1 text-[11px] leading-relaxed opacity-80">
                  Hint: {diagnostic.hint}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}

      {result.output ? (
        <pre
          className={`whitespace-pre-wrap leading-relaxed ${
            hasErrors ? "text-rose-300" : "text-emerald-400"
          }`}
        >
          {result.output}
        </pre>
      ) : null}

      {!result.output && result.diagnostics.length === 0 ? (
        <p className="text-slate-300">No output was produced.</p>
      ) : null}

      {expectedOutput && result.status !== "error" ? (
        <div className="mt-4 rounded-xl border border-slate-600/60 bg-slate-900/60 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Expected output
            </p>
            <button
              type="button"
              onClick={() => void copyExpected(expectedOutput)}
              className="inline-flex items-center gap-1 rounded-full border border-gray-600 bg-gray-800/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gray-200 transition hover:border-emerald-500 hover:text-emerald-300"
            >
              {copiedExpected ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copiedExpected ? "Copied" : "Copy expected"}
            </button>
          </div>
          <pre className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-200">
            {expectedOutput}
          </pre>
        </div>
      ) : null}
    </div>
  );
}
