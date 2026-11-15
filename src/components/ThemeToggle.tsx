"use client";

import { Moon, Sun } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useLearningState();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={toggleTheme}
      className={`group inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-slate-200 bg-slate-100 p-1 transition-colors duration-300 hover:border-slate-300 ${className}`}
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
  );
}
