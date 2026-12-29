"use client";

import { FormEvent, KeyboardEvent, type ReactNode, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { QUIZZES_BY_LANGUAGE } from "@/data/quizzes";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

interface TutorialSearchProps {
  className?: string;
  inputClassName?: string;
  placeholder?: string;
}

type SearchResultKind = "lesson" | "quiz" | "page";
type SearchFilter = "all" | SearchResultKind;

interface SearchResult {
  href: string;
  title: string;
  description: string;
  searchableText: string;
  kind: SearchResultKind;
}

const SEARCH_RESULT_LIMIT = 8;
const RECENT_SEARCH_KEY = "w3school.recent-searches";
const RECENT_SEARCH_LIMIT = 5;
const RESULT_KIND_LABELS: Record<SearchResultKind, string> = {
  lesson: "Lesson",
  quiz: "Quiz",
  page: "Page",
};
const SEARCH_FILTERS: { value: SearchFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "lesson", label: "Lessons" },
  { value: "quiz", label: "Quizzes" },
  { value: "page", label: "Pages" },
];

function HighlightedText({ text, query }: { text: string; query: string }) {
  const needle = query.trim();
  if (!needle) {
    return <>{text}</>;
  }
  const lowerText = text.toLowerCase();
  const normalizedQuery = needle.toLowerCase();
  const parts: ReactNode[] = [];
  let start = 0;
  let matchIndex = lowerText.indexOf(normalizedQuery);
  let key = 0;

  while (matchIndex !== -1) {
    if (matchIndex > start) {
      parts.push(text.slice(start, matchIndex));
    }
    parts.push(
      <mark
        key={`match-${key++}`}
        className="rounded bg-amber-100 px-0.5 text-slate-900"
      >
        {text.slice(matchIndex, matchIndex + needle.length)}
      </mark>,
    );
    start = matchIndex + needle.length;
    matchIndex = lowerText.indexOf(normalizedQuery, start);
  }

  if (start < text.length) {
    parts.push(text.slice(start));
  }
  return <>{parts}</>;
}

export default function TutorialSearch({
  className = "",
  inputClassName = "",
  placeholder = "Search lessons, quizzes, pages...",
}: TutorialSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [filter, setFilter] = useState<SearchFilter>("all");
  const [isFocused, setIsFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(RECENT_SEARCH_KEY);
      if (!stored) {
        return;
      }
      const parsed: unknown = JSON.parse(stored);
      if (
        Array.isArray(parsed) &&
        parsed.every((item) => typeof item === "string")
      ) {
        setRecentSearches(parsed.slice(0, RECENT_SEARCH_LIMIT));
      }
    } catch (error) {
      console.error("Could not load recent searches.", error);
    }
  }, []);

  function rememberSearch(value: string) {
    const normalized = value.trim();
    if (!normalized) {
      return;
    }

    setRecentSearches((current) => {
      const next = [
        normalized,
        ...current.filter(
          (item) => item.toLowerCase() !== normalized.toLowerCase(),
        ),
      ].slice(0, RECENT_SEARCH_LIMIT);
      try {
        localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
      } catch (error) {
        console.error("Could not save recent searches.", error);
      }
      return next;
    });
  }

  function removeRecentSearch(value: string) {
    setRecentSearches((current) => {
      const next = current.filter((item) => item !== value);
      try {
        if (next.length === 0) {
          localStorage.removeItem(RECENT_SEARCH_KEY);
        } else {
          localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
        }
      } catch (error) {
        console.error("Could not update recent searches.", error);
      }
      return next;
    });
  }

  function clearRecentSearches() {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_SEARCH_KEY);
    } catch (error) {
      console.error("Could not clear recent searches.", error);
    }
  }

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
  const matchingResults = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }
    return allResults.filter((result) =>
      result.searchableText.includes(normalizedQuery),
    );
  }, [allResults, normalizedQuery]);
  const filterCounts = useMemo<Record<SearchFilter, number>>(() => {
    const counts: Record<SearchFilter, number> = {
      all: matchingResults.length,
      lesson: 0,
      quiz: 0,
      page: 0,
    };
    for (const result of matchingResults) {
      counts[result.kind] += 1;
    }
    return counts;
  }, [matchingResults]);
  const filteredResults = useMemo(
    () =>
      filter === "all"
        ? matchingResults
        : matchingResults.filter((result) => result.kind === filter),
    [filter, matchingResults],
  );
  const results = useMemo(
    () => filteredResults.slice(0, SEARCH_RESULT_LIMIT),
    [filteredResults],
  );

  const navigateToFirstResult = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = results[activeIndex] ?? results[0];
    if (result) {
      rememberSearch(query);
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
    <div
      className={`relative ${className}`}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget as Node | null)
        ) {
          setIsFocused(false);
        }
      }}
    >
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
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={
            normalizedQuery.length > 0 ||
            (isFocused && recentSearches.length > 0)
          }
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
          ? `${
              filter === "all"
                ? "All result types"
                : `${RESULT_KIND_LABELS[filter]} filter`
            }: showing ${results.length} of ${filteredResults.length} matching search result${
              filteredResults.length === 1 ? "" : "s"
            }.`
          : ""}
      </p>

      {isFocused && !normalizedQuery && recentSearches.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-[60] mt-2 rounded-2xl border border-white/70 bg-white/90 p-2 text-left text-slate-900 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.5)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-2 pb-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Recent searches
            </p>
            <button
              type="button"
              onClick={clearRecentSearches}
              className="text-[11px] font-bold text-slate-500 transition hover:text-red-700"
            >
              Clear
            </button>
          </div>
          <div className="pt-1" aria-label="Recent searches">
            {recentSearches.map((item) => (
              <div key={item} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setQuery(item);
                    setActiveIndex(0);
                    rememberSearch(item);
                  }}
                  className="min-w-0 flex-1 truncate rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {item}
                </button>
                <button
                  type="button"
                  onClick={() => removeRecentSearch(item)}
                  aria-label={`Remove recent search ${item}`}
                  title="Remove recent search"
                  className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-700"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {normalizedQuery && (
        <div className="absolute left-0 right-0 top-full z-[60] mt-2 rounded-2xl border border-white/70 bg-white/90 p-2 text-left text-slate-900 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.5)] backdrop-blur-xl">
          <div
            role="group"
            aria-label="Filter search results"
            className="mb-2 flex flex-wrap gap-1.5 border-b border-slate-100 px-1 pb-2"
          >
            {SEARCH_FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={filter === item.value}
                onClick={() => {
                  setFilter(item.value);
                  setActiveIndex(0);
                }}
                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                  filter === item.value
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {item.label} ({filterCounts[item.value]})
              </button>
            ))}
          </div>
          <p className="mb-1 border-b border-slate-100 px-2 pb-2 text-[11px] font-semibold text-slate-500">
            Showing {results.length} of {filteredResults.length} matching{" "}
            {filter === "all"
              ? "result"
              : `${RESULT_KIND_LABELS[filter].toLowerCase()} result`}
            {filteredResults.length === 1 ? "" : "s"} for{" "}
            <span className="font-bold text-slate-700">
              &ldquo;{query.trim()}&rdquo;
            </span>
          </p>
          <div
            id="tutorial-search-results"
            role="listbox"
            aria-label="Tutorial search results"
            className="max-h-80 overflow-y-auto"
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
                    rememberSearch(query);
                    router.push(result.href);
                    setQuery("");
                  }}
                  className={`block w-full rounded-lg px-3 py-2 text-left ${
                    activeIndex === index ? "bg-emerald-50" : "hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="block text-sm font-semibold">
                      <HighlightedText text={result.title} query={query} />
                    </span>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      {RESULT_KIND_LABELS[result.kind]}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-slate-500">
                    <HighlightedText
                      text={result.description}
                      query={query}
                    />
                  </span>
                </button>
              ))
            ) : (
              <div className="px-3 py-4 text-sm text-slate-600">
                <p>
                  No{" "}
                  {filter === "all"
                    ? "results"
                    : `${RESULT_KIND_LABELS[filter].toLowerCase()} results`}{" "}
                  found for “{query.trim()}”.
                </p>
                <Link
                  href="/help"
                  onClick={() => setQuery("")}
                  className="mt-2 inline-flex font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  Visit the help center
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// claymorphism: applied to src\components\TutorialSearch.tsx
