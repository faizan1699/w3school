export type AchievementIcon = "book" | "flame" | "trophy" | "target";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: AchievementIcon;
  current: number;
  target: number;
  unlocked: boolean;
}

export interface AchievementInput {
  completedCount: number;
  totalChapters: number;
  learningStreak: number;
  weeklyCompletedCount: number;
  weeklyGoal: number;
}

function achievement(
  id: string,
  title: string,
  description: string,
  icon: AchievementIcon,
  current: number,
  target: number,
): Achievement {
  const safeTarget = Math.max(1, target);
  return {
    id,
    title,
    description,
    icon,
    current,
    target: safeTarget,
    unlocked: current >= safeTarget,
  };
}

export function getAchievements({
  completedCount,
  totalChapters,
  learningStreak,
  weeklyCompletedCount,
  weeklyGoal,
}: AchievementInput): Achievement[] {
  return [
    achievement(
      "first-step",
      "First step",
      "Complete your first lesson.",
      "book",
      completedCount,
      1,
    ),
    achievement(
      "five-lessons",
      "Momentum",
      "Complete five lessons.",
      "book",
      completedCount,
      5,
    ),
    achievement(
      "ten-lessons",
      "Building the habit",
      "Complete ten lessons.",
      "target",
      completedCount,
      10,
    ),
    achievement(
      "quarter-way",
      "Quarter of the journey",
      "Complete a quarter of all available lessons.",
      "trophy",
      completedCount,
      Math.ceil(totalChapters / 4),
    ),
    achievement(
      "half-way",
      "Halfway there",
      "Complete half of all available lessons.",
      "trophy",
      completedCount,
      Math.ceil(totalChapters / 2),
    ),
    achievement(
      "week-streak",
      "Seven-day streak",
      "Study on seven consecutive days.",
      "flame",
      learningStreak,
      7,
    ),
    achievement(
      "month-streak",
      "Thirty-day streak",
      "Study on thirty consecutive days.",
      "flame",
      learningStreak,
      30,
    ),
    achievement(
      "weekly-goal",
      "Goal getter",
      "Reach your weekly lesson goal.",
      "target",
      weeklyCompletedCount,
      weeklyGoal,
    ),
  ];
}
