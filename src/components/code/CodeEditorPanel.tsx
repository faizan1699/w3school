"use client";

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

  return (
    <div className="bg-white p-4">
      <textarea
        value={code}
        onChange={(event) => onCodeChange(event.target.value)}
        rows={Math.max(4, code.split("\n").length + 1)}
        className="w-full resize-y rounded border border-white/70 bg-transparent p-2 font-mono text-sm leading-relaxed text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#04AA6D]"
        spellCheck={false}
        aria-label={`${languageLabel} code editor`}
      />
    </div>
  );
}
