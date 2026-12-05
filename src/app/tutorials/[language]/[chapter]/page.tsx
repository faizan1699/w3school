import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const revalidate = 3600;
import Sidebar from "@/components/Sidebar";
import dynamic from "next/dynamic";
const CodePlayground = dynamic(() => import("@/components/CodePlayground"), {
  loading: () => <div className="my-6 h-40 animate-pulse rounded-lg bg-gray-100" />,
});
import QuizExercise from "@/components/QuizExercise";
import ChapterProgressButton from "@/components/ChapterProgressButton";
import LessonNotes from "@/components/LessonNotes";
import RecentlyViewedTracker from "@/components/RecentlyViewedTracker";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import LessonKeyboardNav from "@/components/LessonKeyboardNav";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { ChevronLeft, ChevronRight, Clock3, Home, Lightbulb } from "lucide-react";

interface PageProps {
  params: Promise<{
    language: string;
    chapter: string;
  }>;
}

export async function generateStaticParams() {
  return AVAILABLE_LANGUAGES.flatMap((language) =>
    (TUTORIALS_BY_LANGUAGE[language.slug] ?? []).map((chapter) => ({
      language: language.slug,
      chapter: chapter.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { language, chapter } = await params;
  const currentLang = AVAILABLE_LANGUAGES.find((l) => l.slug === language);
  const currentChapter = TUTORIALS_BY_LANGUAGE[language]?.find(
    (c) => c.slug === chapter,
  );

  if (!currentLang || !currentChapter) {
    return { title: "Lesson not found" };
  }

  return {
    title: `${currentChapter.title} — ${currentLang.name} Tutorial`,
    description: currentChapter.summary,
  };
}

export default async function TutorialChapterPage({ params }: PageProps) {
  const { language, chapter } = await params;

  // Retrieve language metadata
  const currentLang = AVAILABLE_LANGUAGES.find((l) => l.slug === language);
  if (!currentLang) {
    notFound();
  }

  // Load chapters for language
  const chapters = TUTORIALS_BY_LANGUAGE[language];
  if (!chapters || chapters.length === 0) {
    notFound();
  }

  const currentChapterIndex = chapters.findIndex((c) => c.slug === chapter);
  if (currentChapterIndex === -1) {
    notFound();
  }

  const currentChapter = chapters[currentChapterIndex];
  const readingText = [
    currentChapter.summary,
    ...currentChapter.content.flatMap((section) => [
      section.heading,
      ...section.description,
      section.example?.description ?? "",
      ...(section.notes ?? []),
      section.exercise?.question ?? "",
      section.exercise?.hint ?? "",
    ]),
  ].join(" ");
  const readingMinutes = Math.max(
    1,
    Math.ceil(readingText.trim().split(/\s+/).filter(Boolean).length / 200),
  );
  const prevChapter = currentChapterIndex > 0 ? chapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex < chapters.length - 1 ? chapters[currentChapterIndex + 1] : null;

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-88px)] bg-gradient-to-b from-white via-white to-emerald-50/30">
      <ReadingProgressBar />
      <RecentlyViewedTracker chapterPath={`${language}/${chapter}`} />
      <LessonKeyboardNav
        prevHref={
          prevChapter ? `/tutorials/${language}/${prevChapter.slug}` : null
        }
        nextHref={
          nextChapter ? `/tutorials/${language}/${nextChapter.slug}` : null
        }
      />
      {/* Sidebar Navigation */}
      <Sidebar languageSlug={language} chapters={chapters} />

      {/* Main Content Area */}
      <article className="mx-auto flex-1 max-w-4xl px-4 sm:px-8 py-8 overflow-x-hidden">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-gray-500 mb-6 font-medium">
          <Link href="/" className="hover:text-[#04AA6D] flex items-center space-x-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="capitalize">{currentLang.name}</span>
          <span>/</span>
          <span className="text-gray-900 font-semibold">{currentChapter.title}</span>
        </nav>

        {/* Top Prev / Next Navigation Bar */}
        <div className="flex items-center justify-between py-2 border-b border-gray-200 mb-8">
          {prevChapter ? (
            <Link
              href={`/tutorials/${language}/${prevChapter.slug}`}
              className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded flex items-center space-x-1 transition shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>❮ Previous</span>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter && (
            <Link
              href={`/tutorials/${language}/${nextChapter.slug}`}
              className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded flex items-center space-x-1 transition shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] ml-auto"
            >
              <span>Next ❯</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Chapter Title & Summary */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-3">
            {currentChapter.title}
          </h1>          <p className="mb-3 inline-flex items-center gap-1.5 text-sm text-gray-500">
            <Clock3 aria-hidden="true" className="h-4 w-4" />
            <span>{readingMinutes} min read</span>
          </p>
          <p className="text-gray-700 text-base leading-relaxed bg-[#D9EEE1] p-4 rounded-lg border-l-4 border-[#04AA6D]">
            {currentChapter.summary}
          </p>
          <div className="mt-4">
            <ChapterProgressButton
              chapterSlug={currentChapter.slug}
              chapterPath={`${language}/${chapter}`}
            />
          </div>
          <LessonNotes
            key={`${language}/${chapter}`}
            storageKey={`w3school.lesson-notes.${language}/${chapter}`}
          />
        </div>

        {/* On This Page */}
        <nav
          aria-label="On this page"
          className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-4"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
            On this page
          </p>
          <ul className="grid gap-1 sm:grid-cols-2">
            {currentChapter.content.map((section, idx) => (
              <li key={idx}>
                <a
                  href={`#section-${idx}`}
                  className="inline-flex items-center gap-2 rounded px-1.5 py-1 text-sm text-gray-600 transition hover:text-[#04AA6D]"
                >
                  <span aria-hidden="true" className="text-gray-400">
                    §
                  </span>
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Chapter Sections */}
        <div className="space-y-10">
          {currentChapter.content.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2
                id={`section-${idx}`}
                className="scroll-mt-28 text-2xl font-bold text-gray-900 pb-2 border-b border-gray-200"
              >
                {section.heading}
              </h2>

              <div className="space-y-3 text-gray-800 text-sm sm:text-base leading-relaxed">
                {section.description.map((desc, dIdx) => (
                  <p key={dIdx}>{desc}</p>
                ))}
              </div>

              {/* Notes Box */}
              {section.notes && section.notes.length > 0 && (
                <div className="bg-[#FFF4A3] p-4 rounded-lg border-l-4 border-yellow-400 space-y-1 my-4">
                  <div className="flex items-center space-x-2 font-bold text-xs uppercase tracking-wider text-yellow-900 mb-1">
                    <Lightbulb className="w-4 h-4 text-yellow-700" />
                    <span>Good to Know</span>
                  </div>
                  {section.notes.map((note, nIdx) => (
                    <p key={nIdx} className="text-xs sm:text-sm text-yellow-950 leading-relaxed">
                      {note}
                    </p>
                  ))}
                </div>
              )}

              {/* Interactive Code Example */}
              {section.example && (
                <div className="my-6">
                  {section.example.description && (
                    <p className="text-sm text-gray-600 mb-2 font-medium">
                      {section.example.description}
                    </p>
                  )}
                  <CodePlayground
                    title={section.example.title}
                    initialCode={section.example.code}
                    expectedOutput={section.example.output}
                    language={language}
                  />
                </div>
              )}

              {/* Interactive Exercise */}
              {section.exercise && (
                <QuizExercise
                  question={section.exercise.question}
                  codeSnippet={section.exercise.codeSnippet}
                  correctAnswer={section.exercise.correctAnswer}
                  hint={section.exercise.hint}
                />
              )}
            </section>
          ))}
        </div>

        {/* Bottom Prev / Next Navigation Bar */}
        <div className="flex items-center justify-between py-6 border-t border-gray-200 mt-12">
          {prevChapter ? (
            <Link
              href={`/tutorials/${language}/${prevChapter.slug}`}
              className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded flex items-center space-x-1 transition shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>❮ Previous</span>
            </Link>
          ) : (
            <div />
          )}

          {nextChapter && (
            <Link
              href={`/tutorials/${language}/${nextChapter.slug}`}
              className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded flex items-center space-x-1 transition shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)] ml-auto"
            >
              <span>Next ❯</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}

// claymorphism: applied to src/app/tutorials/[language]/[chapter]/page.tsx
