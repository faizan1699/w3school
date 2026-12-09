import Link from "next/link";
import type { Metadata } from "next";
import {
  BookOpen,
  Brain,
  CheckCircle2,
  GraduationCap,
  Mail,
  Target,
} from "lucide-react";
import { AUTHOR } from "@/data/author";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import {
  COURSE_LINKS,
  LEARNING_CATEGORY_LABELS,
  LEARNING_METHODS,
} from "@/data/student-resources";
import { getDevToArticles, getGitHubRepoStats } from "@/lib/free-apis";
import type { LearningCategory } from "@/types/tutorial";
import type {
  CourseLinkDto,
  LearningMethodDto,
  LearningPathCardDto,
  StudentHubHeroDto,
} from "@/dto/student.dto";
import CourseLinksGrid from "@/components/student/CourseLinksGrid";
import CommunityArticles from "@/components/student/CommunityArticles";
import LearningMethodsGrid from "@/components/student/LearningMethodsGrid";
import LearningPathGrid from "@/components/student/LearningPathGrid";
import StudentHubHero from "@/components/student/StudentHubHero";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Student Learning Hub",
  description:
    "Learning methods, advanced language topics, free courses, and community articles for students.",
  authors: [{ name: AUTHOR.name, url: AUTHOR.github }],
};

const CATEGORY_ORDER: LearningCategory[] = [
  "foundations",
  "web",
  "systems",
  "mobile",
  "data",
  "ai",
  "tooling",
];

const methods: LearningMethodDto[] = LEARNING_METHODS;
const courses: CourseLinkDto[] = COURSE_LINKS;
const paths: LearningPathCardDto[] = AVAILABLE_LANGUAGES.map((language) => {
  const category = language.category ?? "foundations";
  return {
    id: language.id,
    name: language.name,
    slug: language.slug,
    tagline: language.tagline,
    description: language.description,
    icon: language.icon,
    color: language.color,
    level: language.level,
    advancedTopics: language.advancedTopics ?? [],
    defaultChapter: language.defaultChapter,
    category,
    categoryLabel: LEARNING_CATEGORY_LABELS[category],
  };
});

export default async function CoursesPage() {
  const [articles, repo] = await Promise.all([
    getDevToArticles(6),
    getGitHubRepoStats(),
  ]);
  const hero: StudentHubHeroDto = {
    pathsCount: paths.length,
    freeCoursesCount: courses.filter((course) => course.free).length,
    methodsCount: methods.length,
    repo,
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50">
      <StudentHubHero data={hero} />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-700">
          <Brain className="h-4 w-4" />
          Learning methods
        </div>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
          Choose how you study
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          Use one method for a week and keep a short reflection. The goal is
          steady practice, not a perfect streak.
        </p>
        <div className="mt-8">
          <LearningMethodsGrid methods={methods} />
        </div>
      </section>

      <section id="learning-paths" className="border-y border-slate-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-700">
            <Target className="h-4 w-4" />
            Advanced learning paths
          </div>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
            Pick your next skill
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Every tutorial now includes an advanced topics chapter. AI, ML, LLM,
            shell, and database paths are ready for students who want to go further.
          </p>
          <div className="mt-10 space-y-12">
            {CATEGORY_ORDER.map((category) => {
              const categoryPaths = paths.filter((path) => path.category === category);
              if (categoryPaths.length === 0) return null;
              return (
                <div key={category}>
                  <div className="flex items-end justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-900">
                      {LEARNING_CATEGORY_LABELS[category]}
                    </h3>
                    <span className="text-xs font-semibold text-slate-500">
                      {categoryPaths.length} paths
                    </span>
                  </div>
                  <div className="mt-5">
                    <LearningPathGrid paths={categoryPaths} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="free-courses" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-700">
          <GraduationCap className="h-4 w-4" />
          Free and trusted courses
        </div>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
          Continue with external courses
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          These links open third-party sites. We keep the list curated and mark
          paid options honestly.
        </p>
        <div className="mt-8">
          <CourseLinksGrid courses={courses} />
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-700">
            <BookOpen className="h-4 w-4" />
            Fresh from the community
          </div>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
            Free developer articles
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Live articles are loaded from the free DEV Community API. If the
            network is unavailable, curated fallback links keep the page useful.
          </p>
          <div className="mt-8">
            <CommunityArticles articles={articles} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                Keep going
              </div>
              <h2 className="mt-3 text-2xl font-black text-slate-900">
                A simple weekly plan
              </h2>
              <ol className="mt-4 grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-3">
                <li>1. Learn one concept.</li>
                <li>2. Build one small example.</li>
                <li>3. Teach it back from memory.</li>
              </ol>
            </div>
            <div className="text-sm leading-6 text-slate-600">
              <p className="font-semibold text-slate-900">Created by {AUTHOR.name}</p>
              <a
                href={`mailto:${AUTHOR.email}`}
                className="mt-1 inline-flex items-center gap-1.5 text-emerald-700 hover:underline"
              >
                <Mail className="h-4 w-4" />
                {AUTHOR.email}
              </a>
              <br />
              <a
                href={AUTHOR.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline"
              >
                github.com/faizan1699
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
