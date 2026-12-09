"use client";

import { FormEvent, KeyboardEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { QUIZZES_BY_LANGUAGE } from "@/data/quizzes";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

interface TutorialSearchProps {
  className?: string;
  inputClassName?: string;
  placeholder?: string;
}

type SearchResultKind = "lesson" | "quiz" | "page";

interface SearchResult {
  href: string;
  title: string;
  description: string;
  searchableText: string;
  kind: SearchResultKind;
}

const SEARCH_RESULT_LIMIT = 8;
const RESULT_KIND_LABELS: Record<SearchResultKind, string> = {
  lesson: "Lesson",
  quiz: "Quiz",
  page: "Page",
};

export default function TutorialSearch({
  className = "",
  inputClassName = "",
  placeholder = "Search lessons, quizzes, pages...",
}: TutorialSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const allResults = useMemo<SearchResult[]>(() => {
    const lessonResults: SearchResult[] = AVAILABLE_LANGUAGES.flatMap(
      (language) =>
        (TUTORIALS_BY_LANGUAGE[language.slug] ?? []).map((chapter) => {
          const sectionText = chapter.content
            .flatMap((section) => [section.heading, ...section.description])
            .join(" ");

          return {
            href: `/tutorials/${language.slug}/${chapter.slug}`,
            title: chapter.title,
            description: `${language.name} · ${chapter.summary}`,
            searchableText: [
              language.name,
              language.tagline,
              chapter.title,
              chapter.summary,
              chapter.section,
              sectionText,
            ]
              .join(" ")
              .toLowerCase(),
            kind: "lesson",
          };
        }),
    );

    const quizResults: SearchResult[] = Object.entries(QUIZZES_BY_LANGUAGE).flatMap(
      ([slug, quiz]) => {
        const language = AVAILABLE_LANGUAGES.find((item) => item.slug === slug);
        if (!language) {
          return [];
        }

        return [
          {
            href: `/quizzes/${slug}`,
            title: quiz.title,
            description: `${language.name} · ${quiz.questions.length} questions · 75% to pass`,
            searchableText: [
              language.name,
              quiz.title,
              "quiz",
              "assessment",
              "test",
              ...quiz.questions.map((item) => item.question),
            ]
              .join(" ")
              .toLowerCase(),
            kind: "quiz",
          },
        ];
      },
    );

    const pageResults: SearchResult[] = [
      {
        href: "/courses",
        title: "Student Learning Hub",
        description: "Courses, study methods, and advanced learning paths",
        searchableText:
          "student hub courses learning methods free courses advanced paths",
        kind: "page",
      },
      {
        href: "/exercises",
        title: "Exercises & Quizzes",
        description: "Practice assessments for every learning path",
        searchableText: "exercises quizzes practice assessment test",
        kind: "page",
      },
      {
        href: "/progress",
        title: "Learning Progress",
        description: "Weekly goals, streaks, and completed lessons",
        searchableText: "progress weekly goal streak completed lessons",
        kind: "page",
      },
      {
        href: "/certificates",
        title: "Certificates",
        description: "Issue and verify course certificates",
        searchableText: "certificates certificate verify award achievement",
        kind: "page",
      },
      {
        href: "/reports",
        title: "Learning Reports",
        description: "Quiz history and cloud-saved results",
        searchableText: "reports quiz history results scores",
        kind: "page",
      },
      {
        href: "/bookmarks",
        title: "Saved Lessons",
        description: "Your bookmarked tutorial chapters",
        searchableText: "bookmarks saved lessons reading list",
        kind: "page",
      },
    ];

    return [...lessonResults, ...quizResults, ...pageResults];
  }, []);

  const normalizedQuery = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }
    return allResults
      .filter((result) => result.searchableText.includes(normalizedQuery))
      .slice(0, SEARCH_RESULT_LIMIT);
  }, [allResults, normalizedQuery]);

  const navigateToFirstResult = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = results[activeIndex] ?? results[0];
    if (result) {
      router.push(result.href);
      setQuery("");
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setQuery("");
      setActiveIndex(0);
    } else if (event.key === "ArrowDown" && results.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length > 0) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + results.length) % results.length);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={navigateToFirstResult} role="search">
        <label className="sr-only" htmlFor="tutorial-search">
          Search lessons, quizzes, and pages
        </label>
        <input
          id="tutorial-search"
          data-tutorial-search
          type="search"
          autoComplete="off"
          placeholder={placeholder}
          aria-keyshortcuts="Control+K Meta+K /"
          title="Search lessons, quizzes, and pages (Ctrl+K, Cmd+K, or /)"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={normalizedQuery.length > 0}
          aria-controls="tutorial-search-results"
          aria-activedescendant={
            normalizedQuery && results.length > 0
              ? `tutorial-search-option-${activeIndex}`
              : undefined
          }
          className={inputClassName}
        />
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
        />
      </form>

      <p
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {normalizedQuery
          ? `${results.length} search result${results.length === 1 ? "" : "s"} available.`
          : ""}
      </p>

      {normalizedQuery && (
        <div
          id="tutorial-search-results"
          role="listbox"
          aria-label="Tutorial search results"
          className="absolute left-0 right-0 top-full z-[60] mt-2 max-h-96 overflow-y-auto rounded-2xl border border-white/70 bg-white/90 p-2 backdrop-blur-xl text-left text-slate-900 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.5)]"
        >
          {results.length > 0 ? (
            results.map((result, index) => (
              <button
                key={result.href}
                id={`tutorial-search-option-${index}`}
                type="button"
                role="option"
                aria-selected={activeIndex === index}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => {
                  router.push(result.href);
                  setQuery("");
                }}
                className={`block w-full rounded-lg px-3 py-2 text-left ${
                  activeIndex === index ? "bg-emerald-50" : "hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="block text-sm font-semibold">
                    {result.title}
                  </span>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                    {RESULT_KIND_LABELS[result.kind]}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-xs text-slate-500">
                  {result.description}
                </span>
              </button>
            ))
          ) : (
            <p className="px-3 py-4 text-sm text-slate-600">
              No lessons found for “{query.trim()}”.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\TutorialSearch.tsx
