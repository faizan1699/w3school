"use client";

import { FormEvent, KeyboardEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { TUTORIALS_BY_LANGUAGE } from "@/data/tutorials";

interface TutorialSearchProps {
  className?: string;
  inputClassName?: string;
  placeholder?: string;
}

interface SearchResult {
  href: string;
  title: string;
  description: string;
  searchableText: string;
}

const SEARCH_RESULT_LIMIT = 8;

export default function TutorialSearch({
  className = "",
  inputClassName = "",
  placeholder = "Search languages and lessons...",
}: TutorialSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const allResults = useMemo<SearchResult[]>(
    () =>
      AVAILABLE_LANGUAGES.flatMap((language) =>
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
          };
        }),
      ),
    [],
  );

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
          Search languages and lessons
        </label>
        <input
          id="tutorial-search"
          data-tutorial-search
          type="search"
          autoComplete="off"
          placeholder={placeholder}
          aria-keyshortcuts="Control+K Meta+K"
          title="Search tutorials (Ctrl+K or Cmd+K)"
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
                <span className="block text-sm font-semibold">{result.title}</span>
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
