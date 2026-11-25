"use client";

import { Moon, Sun } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";

const SIZE_LABELS: Record<string, string> = {
  small: "Small",
  medium: "Medium",
  large: "Large",
};

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme, fontSize, cycleFontSize } = useLearningState();
  const isDark = theme === "dark";

  return (
    <div className={`flex shrink-0 items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={cycleFontSize}
        title={`Text size: ${SIZE_LABELS[fontSize] ?? fontSize}`}
        aria-label={`Text size: ${SIZE_LABELS[fontSize] ?? fontSize}. Click to change.`}
        className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-2 text-xs font-black tracking-tight text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
      >
        A{fontSize === "large" ? "＋" : fontSize === "small" ? "−" : "±"}
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
        onClick={toggleTheme}
        className="group inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-slate-200 bg-slate-100 p-1 transition-colors duration-300 hover:border-slate-300"
      >
        <span
          className={`relative flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition-transform duration-300 ${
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
