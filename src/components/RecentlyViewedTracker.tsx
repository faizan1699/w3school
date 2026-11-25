"use client";

import { useEffect } from "react";
import { useLearningState } from "@/components/LearningStateProvider";

export default function RecentlyViewedTracker({
  chapterPath,
}: {
  chapterPath: string;
}) {
  const { hasLoaded, recordRecentChapter } = useLearningState();

  useEffect(() => {
    if (hasLoaded) {
      recordRecentChapter(chapterPath);
    }
  }, [chapterPath, hasLoaded, recordRecentChapter]);

  return null;
}

// claymorphism: applied to src\components\RecentlyViewedTracker.tsx
