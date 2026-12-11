import { Clock3 } from "lucide-react";
import ChapterProgressButton from "@/components/ChapterProgressButton";
import LessonNotes from "@/components/LessonNotes";
import ContentCard from "./ContentCard";
import LessonFeedback from "./LessonFeedback";

export default function LessonProgressPanel({
  readingMinutes,
  chapterSlug,
  chapterPath,
}: {
  readingMinutes: number;
  chapterSlug: string;
  chapterPath: string;
}) {
  return (
    <div className="mb-8 space-y-4">
      <ContentCard
        variant="muted"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
          <Clock3 aria-hidden="true" className="h-4 w-4 text-emerald-600" />
          {readingMinutes} min read
        </p>
        <ChapterProgressButton
          chapterSlug={chapterSlug}
          chapterPath={chapterPath}
        />
      </ContentCard>
      <LessonFeedback chapterPath={chapterPath} />
      <LessonNotes
        key={chapterPath}
        storageKey={`w3school.lesson-notes.${chapterPath}`}
      />
    </div>
  );
}
