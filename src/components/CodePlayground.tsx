"use client";

import { useEffect, useState } from "react";
import type { CodePlaygroundPropsDto } from "@/dto/code-playground.dto";
import type { CodeRunResultDto } from "@/dto/code.dto";
import { useCopy } from "@/hooks/useCopy";
import {
  CODE_LANGUAGE_LABELS,
  normalizeCodeLanguage,
} from "@/lib/code/constants";
import { buildPreviewDocument } from "@/lib/code/preview";
import { runCode } from "@/lib/code-runner";
import CodeEditorPanel from "./code/CodeEditorPanel";
import CodePlaygroundHeader from "./code/CodePlaygroundHeader";
import CodePlaygroundToolbar from "./code/CodePlaygroundToolbar";
import CodeResultPanel from "./code/CodeResultPanel";

type RunMode = "run" | "check";

export default function CodePlayground({
  title = "Example",
  initialCode,
  expectedOutput,
  language = "python",
}: CodePlaygroundPropsDto) {
  const normalizedLanguage = normalizeCodeLanguage(language);
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<CodeRunResultDto | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [viewMode, setViewMode] = useState<"code" | "preview">("code");
  const { copied, copy } = useCopy();

  useEffect(() => {
    setCode(initialCode);
    setResult(null);
  }, [initialCode, language]);

  const isWebMarkup =
    normalizedLanguage === "html" || normalizedLanguage === "css";
  const previewDocument = buildPreviewDocument(normalizedLanguage, code);
  const languageLabel =
    CODE_LANGUAGE_LABELS[normalizedLanguage] ?? language.toUpperCase();

  const handleRun = async (mode: RunMode) => {
    if (isRunning) return;

    setIsRunning(true);
    setResult(null);

    try {
      const nextResult = await runCode({
        language,
        code,
        expectedOutput,
        execute: mode === "run",
      });
      setResult(nextResult);
    } catch (error) {
      setResult({
        status: "error",
        output: "",
        diagnostics: [
          {
            severity: "error",
            message:
              error instanceof Error
                ? error.message
                : "The code runner could not start.",
          },
        ],
        durationMs: 0,
        executed: false,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setResult(null);
  };

  return (
    <div className="my-6 overflow-hidden rounded-3xl border border-white/60 bg-slate-50/70 shadow-[0_24px_60px_-36px_rgba(15,23,42,0.4)] backdrop-blur">
      <CodePlaygroundHeader
        title={title}
        languageLabel={languageLabel}
        isWebMarkup={isWebMarkup}
        viewMode={viewMode}
        copied={copied}
        onViewModeChange={setViewMode}
        onCopy={() => void copy(code)}
        onReset={handleReset}
      />

      <CodeEditorPanel
        title={title}
        languageLabel={languageLabel}
        code={code}
        viewMode={viewMode}
        isWebMarkup={isWebMarkup}
        previewDocument={previewDocument}
        onCodeChange={setCode}
      />

      <CodePlaygroundToolbar
        isRunning={isRunning}
        result={result}
        onRun={() => void handleRun("run")}
        onCheck={() => void handleRun("check")}
      />

      {result ? (
        <CodeResultPanel result={result} expectedOutput={expectedOutput} />
      ) : null}
    </div>
  );
}
