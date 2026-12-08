import type { LearningCategory, LearningLevel } from "@/types/tutorial";

export interface LearningMethodDto {
  title: string;
  description: string;
  steps: string[];
}

export interface CourseLinkDto {
  title: string;
  provider: string;
  description: string;
  url: string;
  level: LearningLevel;
  free: boolean;
  category: LearningCategory;
}

export interface LearningPathCardDto {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  level?: LearningLevel;
  advancedTopics: string[];
  defaultChapter: string;
  category: LearningCategory;
  categoryLabel: string;
}

export interface StudentHubDto {
  methods: LearningMethodDto[];
  courses: CourseLinkDto[];
  paths: LearningPathCardDto[];
  articles: CommunityArticleDto[];
  repo: GitHubRepoStatsDto | null;
}

export interface CommunityArticleDto {
  id: number;
  title: string;
  description: string;
  url: string;
  author: string;
  tags: string[];
  readingTime: number;
  publishedAt: string;
}

export interface GitHubRepoStatsDto {
  stars: number;
  forks: number;
  openIssues: number;
  url: string;
  description: string;
  updatedAt: string;
}

export interface StudentHubHeroDto {
  pathsCount: number;
  freeCoursesCount: number;
  methodsCount: number;
  repo: GitHubRepoStatsDto | null;
}
