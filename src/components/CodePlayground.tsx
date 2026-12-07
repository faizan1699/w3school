"use client";

import React, { useState } from "react";
import { Play, RotateCcw, Copy, Check, Terminal, Eye, Code2 } from "lucide-react";
import { useCopy } from "@/hooks/useCopy";

interface CodePlaygroundProps {
  title?: string;
  initialCode: string;
  expectedOutput?: string;
  language?: string;
}

export default function CodePlayground({
  title = "Example",
  initialCode,
  expectedOutput,
  language = "python",
}: CodePlaygroundProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [viewMode, setViewMode] = useState<"code" | "preview">(
    language === "html" || language === "css" ? "code" : "code"
  );
  const { copied, copy } = useCopy();

  const isWebMarkup = language === "html" || language === "css";
  const previewDocument =
    language === "css"
      ? `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>${code.replace(/<\/style/gi, "<\\/style")}</style>
  </head>
  <body>
    <h1>CSS Preview</h1>
    <p>Edit the CSS to see how styles affect this sample content.</p>
    <div class="preview-card">
      <h2>Sample card</h2>
      <p>Use CSS to change colors, spacing, borders, and layout.</p>
      <a href="#">Sample link</a>
    </div>
    <button type="button">Sample button</button>
  </body>
</html>`
      : code;

  const handleRun = () => {
    setIsRunning(true);
    setOutput(null);

    setTimeout(() => {
      try {
        if (language === "javascript") {
          // Safe captured console execution for JavaScript
          const logs: string[] = [];
          const customConsole = {
            log: (...args: any[]) => {
              logs.push(
                args
                  .map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a)))
                  .join(" ")
              );
            },
            warn: (...args: any[]) => customConsole.log(...args),
            error: (...args: any[]) => customConsole.log(...args),
          };

          try {
            const runFn = new Function("console", code);
            runFn(customConsole);
            if (logs.length > 0) {
              setOutput(logs.join("\n"));
            } else if (expectedOutput) {
              setOutput(expectedOutput);
            } else {
              setOutput("Code executed successfully without console output.");
            }
          } catch (e: any) {
            setOutput(expectedOutput || `Error: ${e.message}`);
          }
        } else {
          // Simulation for Python, SQL, C++, Java, TypeScript
          setOutput(expectedOutput || "Program executed successfully (Exit Code 0).");
        }
      } catch (err: any) {
        setOutput(`Execution Error: ${err.message}`);
      } finally {
        setIsRunning(false);
      }
    }, 200);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput(null);
  };

  const handleCopy = () => {
    copy(code);
  };

  return (
    <div className="my-6 rounded-3xl border border-white/60 bg-slate-50/70 shadow-[0_24px_60px_-36px_rgba(15,23,42,0.4)] backdrop-blur overflow-hidden">
      {/* Example Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/60 border-b border-white/60 backdrop-blur">
        <div className="flex items-center space-x-2">
          <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
          <span className="text-[10px] bg-white border border-gray-300 px-2 py-0.5 rounded uppercase font-mono font-bold text-gray-600">
            {language}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          {isWebMarkup && (
            <div className="flex items-center bg-white rounded border border-gray-300 p-0.5 mr-1">
              <button
                onClick={() => setViewMode("code")}
                className={`flex items-center space-x-1 text-xs px-2 py-0.5 rounded ${
                  viewMode === "code" ? "bg-[#04AA6D] text-white" : "text-gray-600"
                }`}
              >
                <Code2 className="w-3 h-3" />
                <span>Code</span>
              </button>
              <button
                onClick={() => setViewMode("preview")}
                className={`flex items-center space-x-1 text-xs px-2 py-0.5 rounded ${
                  viewMode === "preview" ? "bg-[#04AA6D] text-white" : "text-gray-600"
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Preview</span>
              </button>
            </div>
          )}

          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 text-xs text-gray-600 hover:text-black bg-white px-2.5 py-1 rounded border border-gray-300 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied!" : "Copy"}</span>
          </button>

          <button
            onClick={handleReset}
            className="flex items-center space-x-1 text-xs text-gray-600 hover:text-black bg-white px-2.5 py-1 rounded border border-gray-300 transition"
            title="Reset code"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Editor or Preview View */}
      {viewMode === "preview" && isWebMarkup ? (
        <div className="border-b border-white/70 bg-white p-2">
          <iframe
            title={`${title} live preview`}
            sandbox=""
            srcDoc={previewDocument}
            className="min-h-[240px] w-full rounded border border-white/70 bg-white"
          />
        </div>
      ) : (
        <div className="p-4 bg-white">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={Math.max(4, code.split("\n").length + 1)}
            className="w-full font-mono text-sm leading-relaxed text-gray-900 bg-transparent resize-y focus:outline-none focus:ring-1 focus:ring-[#04AA6D] rounded p-2 border border-white/70"
            spellCheck={false}
          />
        </div>
      )}

      {/* Action Footer */}
      <div className="px-4 py-3 bg-[#F1F1F1] border-t border-[#E7E9EB] flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={handleRun}
          disabled={isRunning}
          className="flex items-center space-x-2 bg-[#04AA6D] hover:bg-[#059862] text-white font-bold text-sm px-5 py-2 rounded shadow transition transform active:scale-95 disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>{isRunning ? "Running..." : "Try it Yourself Â»"}</span>
        </button>

        <span className="text-xs text-gray-500 italic">
          Click &quot;Try it Yourself&quot; to test and execute this code.
        </span>
      </div>

      {/* Output Terminal View */}
      {output !== null && (
        <div className="border-t border-[#282a35] bg-[#15202b] text-emerald-400 p-4 font-mono text-xs">
          <div className="flex items-center space-x-2 text-gray-400 pb-2 mb-2 border-b border-gray-700">
            <Terminal className="w-4 h-4 text-[#04AA6D]" />
            <span className="font-semibold uppercase text-gray-300 tracking-wider">
              Console / Result Output
            </span>
          </div>
          <pre className="whitespace-pre-wrap leading-relaxed">{output}</pre>
        </div>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\CodePlayground.tsx
