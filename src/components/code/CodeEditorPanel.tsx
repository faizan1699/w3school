"use client";

import type { KeyboardEvent } from "react";
import type { CodeEditorPanelDto } from "@/dto/code-playground.dto";

export default function CodeEditorPanel({
  title,
  languageLabel,
  code,
  viewMode,
  isWebMarkup,
  previewDocument,
  onCodeChange,
}: CodeEditorPanelDto) {
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (
      event.key !== "Tab" ||
      event.shiftKey ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }
    event.preventDefault();
    const target = event.currentTarget;
    const start = target.selectionStart;
    const end = target.selectionEnd;
    const indentation = "  ";
    onCodeChange(code.slice(0, start) + indentation + code.slice(end));
    window.requestAnimationFrame(() => {
      target.selectionStart = start + indentation.length;
      target.selectionEnd = start + indentation.length;
    });
  }

  if (viewMode === "preview" && isWebMarkup) {
    return (
      <div className="border-b border-white/70 bg-white p-2">
        <iframe
          title={`${title} live preview`}
          sandbox="allow-scripts"
          srcDoc={previewDocument}
          className="min-h-[240px] w-full rounded border border-white/70 bg-white"
        />
      </div>
    );
  }

  const lineCount = code.split("\n").length;
  const characterCount = code.length;

  return (
    <div className="bg-white p-4">
      <textarea
        value={code}
        onChange={(event) => onCodeChange(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={Math.max(4, lineCount + 1)}
        className="w-full resize-y rounded border border-white/70 bg-transparent p-2 font-mono text-sm leading-relaxed text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#04AA6D]"
        spellCheck={false}
        title="Press Tab to insert two spaces"
        aria-label={`${languageLabel} code editor`}
      />
      <div
        className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded border border-white/70 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-500"
        role="status"
        aria-live="polite"
        aria-label="Editor statistics"
      >
        <span>
          {lineCount} line{lineCount === 1 ? "" : "s"}
        </span>
        <span>
          {characterCount.toLocaleString()} character
          {characterCount === 1 ? "" : "s"}
        </span>
      </div>
    </div>
  );
}
