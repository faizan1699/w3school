import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, BadgeCheck, BookOpen } from "lucide-react";
import QuizRunner from "@/components/QuizRunner";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { getPublicQuiz } from "@/data/quizzes";

interface QuizPageProps {
  params: Promise<{ language: string }>;
}

export async function generateMetadata({
  params,
}: QuizPageProps): Promise<Metadata> {
  const { language } = await params;
  const languageInfo = AVAILABLE_LANGUAGES.find((l) => l.slug === language);
  if (!languageInfo) {
    return { title: "Quiz not found", robots: { index: false, follow: false } };
  }

  return {
    title: `${languageInfo.name} Quiz`,
    description: `Test your ${languageInfo.name} knowledge with an interactive quiz and earn a shareable certificate.`,
    alternates: { canonical: `/quizzes/${language}` },
    openGraph: {
      url: `/quizzes/${language}`,
      title: `${languageInfo.name} Quiz`,
      description: `Test your ${languageInfo.name} knowledge and earn a shareable certificate.`,
    },
  };
}

export default async function LanguageQuizPage({ params }: QuizPageProps) {
  const { language } = await params;
  const languageInfo = AVAILABLE_LANGUAGES.find(
    (item) => item.slug === language,
  );
  const quiz = getPublicQuiz(language);

  if (!languageInfo || !quiz) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50">
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-4 py-10 text-white sm:py-14">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/exercises"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All quizzes
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl"
              style={{ backgroundColor: `${languageInfo.color}35` }}
              aria-hidden="true"
            >
              {languageInfo.icon}
            </span>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                <BadgeCheck className="h-3.5 w-3.5" />
                Course assessment
              </div>
              <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                {quiz.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Check your understanding of {languageInfo.name}. Pass the quiz
                to earn a shareable course certificate.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            {quiz.questions.length} questions
            <span className="mx-2 text-slate-300">|</span>
            75% to pass
          </p>
          <Link
            href={`/tutorials/${language}/${languageInfo.defaultChapter}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            <BookOpen className="h-4 w-4" />
            Review lessons
          </Link>
        </div>
        <QuizRunner
          language={language}
          languageName={languageInfo.name}
          defaultChapter={languageInfo.defaultChapter}
          quiz={quiz}
        />
      </section>
    </main>
  );
}

// claymorphism: applied to src/app/quizzes/[language]/page.tsx
