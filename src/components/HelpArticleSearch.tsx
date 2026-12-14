"use client";

import { useMemo, useState } from "react";
import type { HelpArticle } from "@/data/help";

export default function HelpArticleSearch({
  articles,
}: {
  articles: HelpArticle[];
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredArticles = useMemo(
    () =>
      normalizedQuery
        ? articles.filter((article) =>
            [article.category, article.question, article.answer]
              .join(" ")
              .toLowerCase()
              .includes(normalizedQuery),
          )
        : articles,
    [articles, normalizedQuery],
  );

  return (
    <>
      <label
        htmlFor="help-article-search"
        className="mt-4 block text-sm font-semibold text-slate-700"
      >
        Search help articles
      </label>
      <input
        id="help-article-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Try “progress” or “offline”"
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
      />
      <p className="sr-only" aria-live="polite">
        {filteredArticles.length} help article
        {filteredArticles.length === 1 ? "" : "s"} found.
      </p>
      <div className="mt-4 space-y-3">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <details
              key={article.id}
              id={article.id}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-start gap-3 font-bold text-slate-900 marker:hidden">
                <span className="flex-1">{article.question}</span>
                <span
                  aria-hidden="true"
                  className="text-lg leading-5 text-emerald-700 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {article.answer}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                {article.category}
              </p>
            </details>
          ))
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center text-sm text-slate-600">
            No help articles match “{query.trim()}”.
          </p>
        )}
      </div>
    </>
  );
}
