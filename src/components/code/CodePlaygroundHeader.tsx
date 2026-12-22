"use client";

import { Check, Code2, Copy, Download, Eye, RotateCcw } from "lucide-react";
import type { CodePlaygroundHeaderDto } from "@/dto/code-playground.dto";

export default function CodePlaygroundHeader({
  title,
  languageLabel,
  isWebMarkup,
  viewMode,
  copied,
  onViewModeChange,
  onCopy,
  onDownload,
  onReset,
}: CodePlaygroundHeaderDto) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/60 bg-white/60 px-4 py-2.5 backdrop-blur">
      <div className="flex min-w-0 items-center gap-2">
        <h4 className="truncate text-sm font-bold text-gray-800">{title}</h4>
        <span className="rounded border border-gray-300 bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-gray-600">
          {languageLabel}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {isWebMarkup ? (
          <div className="mr-1 flex items-center rounded border border-gray-300 bg-white p-0.5">
            <button
              type="button"
              onClick={() => onViewModeChange("code")}
              className={`flex items-center gap-1 rounded px-2 py-0.5 text-xs ${
                viewMode === "code"
                  ? "bg-[#04AA6D] text-white"
                  : "text-gray-600"
              }`}
            >
              <Code2 className="h-3 w-3" />
              <span>Code</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("preview")}
              className={`flex items-center gap-1 rounded px-2 py-0.5 text-xs ${
                viewMode === "preview"
                  ? "bg-[#04AA6D] text-white"
                  : "text-gray-600"
              }`}
            >
              <Eye className="h-3 w-3" />
              <span>Preview</span>
            </button>
          </div>
        ) : null}

        <button
          type="button"
          onClick={onCopy}
          className="flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs text-gray-600 transition hover:text-black"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-green-600" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span>{copied ? "Copied!" : "Copy"}</span>
        </button>

        <button
          type="button"
          onClick={onDownload}
          className="flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs text-gray-600 transition hover:text-black"
          title="Download code"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Download</span>
        </button>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs text-gray-600 transition hover:text-black"
          title="Reset code"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
