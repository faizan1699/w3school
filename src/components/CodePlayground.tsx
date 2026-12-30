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

function hashDraftKey(value: string): string {
  let hash = 5381;
  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) + hash) ^ value.charCodeAt(index);
    hash >>>= 0;
  }
  return hash.toString(36);
}

const CODE_EXTENSIONS: Record<string, string> = {
  javascript: "js",
  typescript: "ts",
  python: "py",
  html: "html",
  css: "css",
  sql: "sql",
  cpp: "cpp",
  java: "java",
  c: "c",
  csharp: "cs",
  go: "go",
  rust: "rs",
  php: "php",
  ruby: "rb",
  kotlin: "kt",
  swift: "swift",
  r: "r",
  bash: "sh",
  powershell: "ps1",
  react: "jsx",
  node: "js",
  mongodb: "js",
  "machine-learning": "py",
  "artificial-intelligence": "py",
  "llm-engineering": "py",
};

export default function CodePlayground({
  title = "Example",
  initialCode,
  expectedOutput,
  language = "python",
}: CodePlaygroundPropsDto) {
  const normalizedLanguage = normalizeCodeLanguage(language);
  const draftStorageKey =
    "w3school.playground-draft." +
    normalizedLanguage +
    "." +
    hashDraftKey(title + "|" + initialCode);
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<CodeRunResultDto | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [viewMode, setViewMode] = useState<"code" | "preview">("code");
  const { copied, copy } = useCopy();

  useEffect(() => {
    setResult(null);
    try {
      const savedDraft = localStorage.getItem(draftStorageKey);
      setCode(
        savedDraft !== null && savedDraft !== initialCode
          ? savedDraft
          : initialCode,
      );
    } catch (error) {
      console.error("Could not load playground draft.", error);
      setCode(initialCode);
    }
  }, [draftStorageKey, initialCode]);

  const handleCodeChange = (nextCode: string) => {
    setCode(nextCode);
    try {
      if (nextCode === initialCode) {
        localStorage.removeItem(draftStorageKey);
      } else {
        localStorage.setItem(draftStorageKey, nextCode);
      }
    } catch (error) {
      console.error("Could not save playground draft.", error);
    }
  };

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
    try {
      localStorage.removeItem(draftStorageKey);
    } catch (error) {
      console.error("Could not clear playground draft.", error);
    }
  };

  const handleDownload = () => {
    const extension = CODE_EXTENSIONS[normalizedLanguage] ?? "txt";
    const baseName =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "example";
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = baseName + "." + extension;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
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
        onDownload={handleDownload}
        onReset={handleReset}
      />

      {code !== initialCode ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-white/60 bg-emerald-50/70 px-4 py-1.5 text-[11px] font-semibold text-emerald-800"
        >
          <span>Draft autosaved in this browser.</span>
          <button
            type="button"
            onClick={handleReset}
            className="rounded border border-emerald-200 bg-white px-2 py-0.5 text-[11px] font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-50"
          >
            Reset draft
          </button>
        </div>
      ) : null}

      <CodeEditorPanel
        title={title}
        languageLabel={languageLabel}
        code={code}
        viewMode={viewMode}
        isWebMarkup={isWebMarkup}
        previewDocument={previewDocument}
        onCodeChange={handleCodeChange}
        onRun={() => void handleRun("run")}
        onCheck={() => void handleRun("check")}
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
