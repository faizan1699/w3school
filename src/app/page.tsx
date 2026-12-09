import type { Metadata } from "next";
import RecentlyViewedLessons from "@/components/RecentlyViewedLessons";
import HomeHero from "@/components/home/HomeHero";
import LearningToolkitSection from "@/components/home/LearningToolkitSection";
import LearningPathsSection from "@/components/home/LearningPathsSection";
import LearnSmarterSection from "@/components/home/LearnSmarterSection";
import { AUTHOR } from "@/data/author";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Home",
  description:
    "Start learning programming with interactive tutorials, exercises, quizzes, and progress tracking.",
  authors: [{ name: AUTHOR.name, url: AUTHOR.github }],
  creator: AUTHOR.name,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "W3Schools Learning Platform",
    description:
      "Start learning programming with interactive tutorials, exercises, quizzes, and progress tracking.",
  },
};

const totalChapters = Object.values(TUTORIALS_BY_LANGUAGE).reduce(
  (total, chapters) => total + chapters.length,
  0,
);

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-[#f8fafc]">
      <HomeHero totalChapters={totalChapters} />
      <RecentlyViewedLessons />
      <LearningToolkitSection />
      <LearningPathsSection />
      <LearnSmarterSection />
    </div>
  );
}
