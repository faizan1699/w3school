"use client";

import { Moon, RotateCcw, Sun } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";

const SIZE_LABELS: Record<string, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
};

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme, fontSize, cycleFontSize, resetFontSize } =
    useLearningState();
  const isDark = theme === "dark";

  return (
    <div className={`flex shrink-0 items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={cycleFontSize}
        title={`Text size: ${SIZE_LABELS[fontSize] ?? fontSize}`}
        aria-label={`Text size: ${SIZE_LABELS[fontSize] ?? fontSize}. Click to change.`}
        className="inline-flex h-9 items-center justify-center rounded-2xl border border-white/70 bg-white/80 px-2 shadow-[0_10px_24px_-18px_rgba(15,23,42,0.35)] backdrop-blur text-xs font-black tracking-tight text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
      >
        A{fontSize === "large" ? "ï¼‹" : fontSize === "small" ? "âˆ’" : "Â±"}
      </button>
      <button
        type="button"
        onClick={resetFontSize}
        disabled={fontSize === "medium"}
        title="Reset text size to medium"
        aria-label="Reset text size to medium"
        className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/70 bg-white/80 text-slate-600 shadow-[0_10px_24px_-18px_rgba(15,23,42,0.35)] backdrop-blur transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:cursor-default disabled:opacity-40"
      >
        <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
        onClick={toggleTheme}
        className="group inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-white/70 bg-slate-100/80 p-1 shadow-inner backdrop-blur transition-colors duration-300 hover:border-slate-300"
      >
        <span
          className={`relative flex h-7 w-7 items-center justify-center rounded-full shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] transition-transform duration-300 ${
            isDark
              ? "translate-x-[2.125rem] bg-slate-900 text-amber-300"
              : "translate-x-0 bg-white text-amber-500"
          }`}
        >
          <Sun
            aria-hidden="true"
            className={`absolute h-4 w-4 transition-all duration-300 ${
              isDark ? "scale-0 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
            }`}
          />
          <Moon
            aria-hidden="true"
            className={`absolute h-4 w-4 transition-all duration-300 ${
              isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0"
            }`}
          />
        </span>
      </button>
    </div>
  );
}

// claymorphism: applied to src\components\ThemeToggle.tsx
