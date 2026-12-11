import type { Chapter } from "@/types/tutorial";
import LessonBreadcrumbs from "./LessonBreadcrumbs";
import OfflineLessonNotice from "@/components/OfflineLessonNotice";
import LessonFooterNav from "./LessonFooterNav";
import LessonHeader from "./LessonHeader";
import LessonNavigation from "./LessonNavigation";
import LessonProgressPanel from "./LessonProgressPanel";
import LessonRelated from "./LessonRelated";
import LessonSectionCard from "./LessonSectionCard";
import LessonStructuredData from "./LessonStructuredData";
import LessonTableOfContents from "./LessonTableOfContents";
import type { LessonTemplateContent } from "./types";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import RecentlyViewedTracker from "@/components/RecentlyViewedTracker";
import LessonKeyboardNav from "@/components/LessonKeyboardNav";
import Sidebar from "@/components/Sidebar";

export default function LessonTemplate({
  content,
  chapters,
  prevChapter,
  nextChapter,
  chapterPath,
}: {
  content: LessonTemplateContent;
  chapters: Chapter[];
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
  chapterPath: string;
}) {
  const prevHref = prevChapter
    ? `/tutorials/${content.language}/${prevChapter.slug}`
    : null;
  const nextHref = nextChapter
    ? `/tutorials/${content.language}/${nextChapter.slug}`
    : null;

  return (
    <div className="flex min-h-[calc(100vh-88px)] flex-col bg-gradient-to-b from-white via-white to-emerald-50/30 md:flex-row">
      <LessonStructuredData
        languageSlug={content.language}
        languageName={content.languageName}
        chapterSlug={content.slug}
        chapterTitle={content.title}
      />
      <ReadingProgressBar />
      <RecentlyViewedTracker chapterPath={chapterPath} />
      <LessonKeyboardNav prevHref={prevHref} nextHref={nextHref} />
      <Sidebar languageSlug={content.language} chapters={chapters} />

      <article className="mx-auto w-full max-w-4xl flex-1 overflow-x-hidden px-4 py-8 sm:px-8">
        <LessonBreadcrumbs
          languageName={content.languageName}
          chapterTitle={content.title}
        />
        <OfflineLessonNotice />
        <LessonNavigation
          prevHref={prevHref}
          nextHref={nextHref}
          prevTitle={prevChapter?.title}
          nextTitle={nextChapter?.title}
        />
        <LessonHeader
          languageName={content.languageName}
          title={content.title}
          summary={content.summary}
        />
        <LessonProgressPanel
          readingMinutes={content.readingMinutes}
          chapterSlug={content.slug}
          chapterPath={chapterPath}
        />
        <LessonTableOfContents
          items={content.sections.map((section) => ({
            id: section.id,
            heading: section.heading,
          }))}
        />
        <div className="space-y-10">
          {content.sections.map((section) => (
            <LessonSectionCard key={section.id} section={section} />
          ))}
        </div>
        <LessonRelated
          chapters={chapters}
          currentSlug={content.slug}
          languageSlug={content.language}
        />
        <LessonFooterNav
          prevHref={prevHref}
          nextHref={nextHref}
          prevTitle={prevChapter?.title}
          nextTitle={nextChapter?.title}
        />
      </article>
    </div>
  );
}
