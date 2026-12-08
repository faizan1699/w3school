import { AUTHOR } from "@/data/author";
import { isSafeUrl } from "@/lib/is-safe-url";
import type {
  CommunityArticleDto,
  GitHubRepoStatsDto,
} from "@/dto/student.dto";

const DEV_TO_FALLBACK: CommunityArticleDto[] = [
  {
    id: 1,
    title: "JavaScript articles on DEV Community",
    description:
      "Practical JavaScript tutorials, patterns, and discussions from the DEV community.",
    url: "https://dev.to/t/javascript",
    author: "DEV Community",
    tags: ["javascript", "webdev"],
    readingTime: 5,
    publishedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: 2,
    title: "React articles on DEV Community",
    description:
      "Component patterns, hooks, performance notes, and real-world React lessons.",
    url: "https://dev.to/t/react",
    author: "DEV Community",
    tags: ["react", "frontend"],
    readingTime: 6,
    publishedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: 3,
    title: "Python articles on DEV Community",
    description:
      "Python automation, data science, and backend articles written by developers.",
    url: "https://dev.to/t/python",
    author: "DEV Community",
    tags: ["python", "beginners"],
    readingTime: 5,
    publishedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: 4,
    title: "AI articles on DEV Community",
    description:
      "LLM engineering, machine learning, and responsible AI discussions from practitioners.",
    url: "https://dev.to/t/ai",
    author: "DEV Community",
    tags: ["ai", "machinelearning"],
    readingTime: 7,
    publishedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: 5,
    title: "SQL articles on DEV Community",
    description:
      "Query design, database modeling, and practical SQL lessons for developers.",
    url: "https://dev.to/t/sql",
    author: "DEV Community",
    tags: ["sql", "database"],
    readingTime: 4,
    publishedAt: "2026-01-01T00:00:00Z",
  },
  {
    id: 6,
    title: "Career and learning articles on DEV Community",
    description:
      "Study habits, portfolio advice, and career stories from working developers.",
    url: "https://dev.to/t/career",
    author: "DEV Community",
    tags: ["career", "learning"],
    readingTime: 5,
    publishedAt: "2026-01-01T00:00:00Z",
  },
];

interface DevToArticle {
  id: number;
  title: string;
  description: string | null;
  url: string;
  user: { name: string };
  tag_list: string[];
  reading_time_minutes: number;
  published_at: string;
}

interface GitHubRepoResponse {
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  html_url: string;
  description: string | null;
  updated_at: string;
}

export async function getDevToArticles(
  limit = 6,
): Promise<CommunityArticleDto[]> {
  try {
    const response = await fetch(
      `https://dev.to/api/articles?per_page=${limit}&top=7`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      return DEV_TO_FALLBACK.slice(0, limit);
    }

    const data = (await response.json()) as DevToArticle[];
    if (!Array.isArray(data) || data.length === 0) {
      return DEV_TO_FALLBACK.slice(0, limit);
    }

    const safeArticles = data.filter(
      (article) =>
        typeof article?.url === "string" &&
        isSafeUrl(article.url) &&
        typeof article.title === "string" &&
        Array.isArray(article.tag_list),
    );
    if (safeArticles.length === 0) {
      return DEV_TO_FALLBACK.slice(0, limit);
    }

    return safeArticles.slice(0, limit).map((article) => ({
      id: article.id,
      title: article.title,
      description:
        article.description?.trim() ||
        `A ${article.tag_list.join(", ") || "developer"} article from DEV Community.`,
      url: article.url,
      author: article.user?.name || "DEV Community",
      tags: article.tag_list.slice(0, 3),
      readingTime: article.reading_time_minutes || 5,
      publishedAt: article.published_at,
    }));
  } catch {
    return DEV_TO_FALLBACK.slice(0, limit);
  }
}

export async function getGitHubRepoStats(): Promise<GitHubRepoStatsDto | null> {
  try {
    const response = await fetch("https://api.github.com/repos/faizan1699/w3school", {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "w3school-learning-platform",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as GitHubRepoResponse;
    return {
      stars: data.stargazers_count,
      forks: data.forks_count,
      openIssues: data.open_issues_count,
      url:
        typeof data.html_url === "string" && isSafeUrl(data.html_url)
          ? data.html_url
          : AUTHOR.repo,
      description: data.description || "Interactive programming learning platform.",
      updatedAt: data.updated_at,
    };
  } catch {
    return null;
  }
}
