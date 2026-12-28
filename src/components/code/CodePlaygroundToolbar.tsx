"use client";

import { Loader2, Play, ShieldCheck } from "lucide-react";
import type { CodePlaygroundToolbarDto } from "@/dto/code-playground.dto";
import CodeStatusBadge from "./CodeStatusBadge";

export default function CodePlaygroundToolbar({
  isRunning,
  result,
  onRun,
  onCheck,
}: CodePlaygroundToolbarDto) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E9EB] bg-[#F1F1F1] px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onRun}
          disabled={isRunning}
          aria-busy={isRunning}
          aria-keyshortcuts="Control+Enter Meta+Enter"
          title="Run code (Ctrl+Enter or Cmd+Enter while editing)"
          className="flex items-center gap-2 rounded bg-[#04AA6D] px-5 py-2 text-sm font-bold text-white shadow transition hover:bg-[#059862] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRunning ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Play className="h-4 w-4 fill-white" />
          )}
          <span>{isRunning ? "Running..." : "Run code"}</span>
        </button>

        <button
          type="button"
          onClick={onCheck}
          disabled={isRunning}
          aria-keyshortcuts="Control+Shift+Enter Meta+Shift+Enter"
          title="Check only (Shift+Ctrl+Enter or Shift+Cmd+Enter while editing)"
          className="flex items-center gap-2 rounded border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShieldCheck className="h-4 w-4" />
          <span>Check only</span>
        </button>

        {result ? <CodeStatusBadge result={result} /> : null}
      </div>

      <span className="max-w-lg text-xs italic text-gray-500">
        Ctrl/Cmd+Enter runs code, Shift+Ctrl/Cmd+Enter checks only. JavaScript
        runs in an isolated worker with a timeout; other languages use static
        checks in this offline playground.
      </span>
    </div>
  );
}
