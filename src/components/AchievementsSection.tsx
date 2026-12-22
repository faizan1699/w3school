"use client";

import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Copy,
  Flame,
  Lock,
  Target,
  Trophy,
} from "lucide-react";
import type { Achievement, AchievementIcon } from "@/lib/achievements";

const ICONS: Record<AchievementIcon, typeof BookOpen> = {
  book: BookOpen,
  flame: Flame,
  trophy: Trophy,
  target: Target,
};

export default function AchievementsSection({
  achievements,
}: {
  achievements: Achievement[];
}) {
  const unlockedCount = achievements.filter((item) => item.unlocked).length;
  const [copied, setCopied] = useState(false);

  async function copySummary() {
    const unlockedTitles = achievements
      .filter((item) => item.unlocked)
      .map((item) => item.title);
    const summary =
      "Achievements: " +
      unlockedCount +
      " of " +
      achievements.length +
      " unlocked." +
      (unlockedTitles.length > 0
        ? " Unlocked: " + unlockedTitles.join(", ") + "."
        : "");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-labelledby="achievements-heading"
      className="mb-8 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Milestones
          </p>
          <h2
            id="achievements-heading"
            className="mt-1 text-lg font-bold text-slate-900"
          >
            Achievements
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Unlock badges as your learning habit grows.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800">
            {unlockedCount} of {achievements.length} unlocked
          </span>
          <button
            type="button"
            onClick={() => void copySummary()}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-white px-3 py-1.5 text-xs font-bold text-amber-800 transition hover:border-amber-300 hover:bg-amber-50"
          >
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            {copied ? "Summary copied" : "Copy summary"}
          </button>
        </div>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {achievements.map((achievement) => {
          const Icon = ICONS[achievement.icon];
          const percent = Math.min(
            100,
            Math.round((achievement.current / achievement.target) * 100),
          );

          return (
            <li
              key={achievement.id}
              className={`rounded-2xl border p-4 transition ${
                achievement.unlocked
                  ? "border-emerald-200 bg-emerald-50/70"
                  : "border-slate-200 bg-slate-50/80"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    achievement.unlocked
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-slate-400"
                  }`}
                >
                  {achievement.unlocked ? (
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <Lock aria-hidden="true" className="h-4 w-4" />
                  )}
                </span>
                {achievement.unlocked && (
                  <CheckCircle2
                    aria-label="Unlocked"
                    className="h-4 w-4 text-emerald-600"
                  />
                )}
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900">
                {achievement.title}
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-600">
                {achievement.description}
              </p>
              <div
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-white"
                role="progressbar"
                aria-label={`${achievement.title} progress`}
                aria-valuemin={0}
                aria-valuemax={achievement.target}
                aria-valuenow={Math.min(
                  achievement.current,
                  achievement.target,
                )}
              >
                <div
                  className={`h-full rounded-full ${
                    achievement.unlocked ? "bg-emerald-500" : "bg-slate-300"
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] font-semibold text-slate-500">
                {Math.min(achievement.current, achievement.target)} /{" "}
                {achievement.target}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
