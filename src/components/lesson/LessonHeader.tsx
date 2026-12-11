import ContentCard from "./ContentCard";
import LanguageBadge from "./LanguageBadge";
import LessonPrintButton from "./LessonPrintButton";
import LessonShareButton from "./LessonShareButton";

export default function LessonHeader({
  languageName,
  title,
  summary,
}: {
  languageName: string;
  title: string;
  summary: string;
}) {
  return (
    <header className="mb-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <LanguageBadge language={languageName} />
        <div className="flex flex-wrap items-start justify-end gap-2">
          <LessonShareButton title={title} />
          <LessonPrintButton />
        </div>
      </div>
      <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h1>
      <ContentCard variant="summary">
        <p className="text-base leading-relaxed text-slate-700">{summary}</p>
      </ContentCard>
    </header>
  );
}
