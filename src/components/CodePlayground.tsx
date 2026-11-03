"use client";

import React, { useState } from "react";
import { Play, RotateCcw, Copy, Check, Terminal } from "lucide-react";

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
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setOutput(null);

    // Simple simulated Python output execution engine for interactive browser learning
    setTimeout(() => {
      try {
        const lines = code.split("\n");
        const outputs: string[] = [];

        // Check for common print statements
        lines.forEach((line) => {
          const trimmed = line.trim();
          const printMatch = trimmed.match(/^print\((.*)\)$/);
          if (printMatch) {
            let inner = printMatch[1].trim();
            // Handle string literals
            if (
              (inner.startsWith('"') && inner.endsWith('"')) ||
              (inner.startsWith("'") && inner.endsWith("'"))
            ) {
              outputs.push(inner.slice(1, -1));
            } else if (!isNaN(Number(inner))) {
              outputs.push(inner);
            } else if (expectedOutput) {
              // Fallback to expected output snippet
              outputs.push(expectedOutput);
            } else {
              outputs.push(`[Output for: ${inner}]`);
            }
          }
        });

        if (outputs.length > 0) {
          // Remove duplicates if simple simulation
          setOutput(expectedOutput || outputs.join("\n"));
        } else {
          setOutput(expectedOutput || "Program executed successfully with 0 exit code.");
        }
      } catch (err: any) {
        setOutput(`Traceback (most recent call last):\n  Error: ${err.message}`);
      } finally {
        setIsRunning(false);
      }
    }, 250);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-lg border border-[#E7E9EB] bg-[#F1F1F1] shadow-sm overflow-hidden">
      {/* Example Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#E7E9EB] border-b border-gray-300">
        <h4 className="font-bold text-gray-800 text-sm">{title}</h4>
        <div className="flex items-center space-x-2">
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

      {/* Code Editor Area */}
      <div className="p-4 bg-white">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={Math.max(4, code.split("\n").length + 1)}
          className="w-full font-mono text-sm leading-relaxed text-gray-900 bg-transparent resize-y focus:outline-none focus:ring-1 focus:ring-[#04AA6D] rounded p-2 border border-gray-200"
          spellCheck={false}
        />
      </div>

      {/* Action Footer */}
      <div className="px-4 py-3 bg-[#F1F1F1] border-t border-[#E7E9EB] flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={handleRun}
          disabled={isRunning}
          className="flex items-center space-x-2 bg-[#04AA6D] hover:bg-[#059862] text-white font-bold text-sm px-5 py-2 rounded shadow transition transform active:scale-95 disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>{isRunning ? "Running..." : "Try it Yourself »"}</span>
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
            <span className="font-semibold uppercase text-gray-300 tracking-wider">Console Output</span>
          </div>
          <pre className="whitespace-pre-wrap leading-relaxed">{output}</pre>
        </div>
      )}
    </div>
  );
}
