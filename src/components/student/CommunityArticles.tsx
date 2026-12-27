"use client";

import { useMemo, useState } from "react";
import { Clock, ExternalLink, Rss, Search, User, X } from "lucide-react";
import type { CommunityArticleDto } from "@/dto/student.dto";

interface CommunityArticlesProps {
  articles: CommunityArticleDto[];
}

export default function CommunityArticles({
  articles,
}: CommunityArticlesProps) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("all");
  const normalizedQuery = query.trim().toLowerCase();
  const tags = useMemo(
    () =>
      Array.from(new Set(articles.flatMap((article) => article.tags))).sort(
        (left, right) => left.localeCompare(right),
      ),
    [articles],
  );
  const filteredArticles = useMemo(
    () =>
      articles.filter((article) => {
        const matchesTag = tag === "all" || article.tags.includes(tag);
        const matchesQuery =
          !normalizedQuery ||
          [
            article.title,
            article.description,
            article.author,
            ...article.tags,
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);
        return matchesTag && matchesQuery;
      }),
    [articles, normalizedQuery, tag],
  );
  const hasFilters = normalizedQuery.length > 0 || tag !== "all";

  return (
    <div>
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search community articles</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles by title, topic, or author..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear article search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </label>
          <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <span className="sr-only sm:not-sr-only">Tag</span>
            <select
              value={tag}
              onChange={(event) => setTag(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 sm:w-auto"
            >
              <option value="all">All tags</option>
              {tags.map((item) => (
                <option key={item} value={item}>
                  #{item}
                </option>
              ))}
            </select>
          </label>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setTag("all");
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
              Clear
            </button>
          ) : null}
        </div>
        <p className="mt-3 text-xs font-semibold text-slate-500" aria-live="polite">
          Showing {filteredArticles.length} of {articles.length} community article
          {articles.length === 1 ? "" : "s"}
        </p>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
          <p className="font-bold text-slate-800">No articles match.</p>
          <p className="mt-1 text-sm text-slate-600">
            Try another keyword or clear the tag filter.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredArticles.map((article) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700">
                  <Rss className="h-3.5 w-3.5" />
                  DEV Community
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readingTime} min
                </span>
              </div>
              <h3 className="mt-4 line-clamp-2 text-lg font-bold text-slate-900 group-hover:text-sky-700">
                {article.title}
              </h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
                {article.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {article.tags.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full px-2 py-1 text-[11px] font-medium ${
                      tag === item
                        ? "bg-sky-100 text-sky-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    #{item}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-sky-700">
                  Read
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
