"use client";

import { useMemo, useState } from "react";
import { Copy, Download, Printer, Share2 } from "lucide-react";
import type { HelpArticle } from "@/data/help";

export default function HelpArticleSearch({
  articles,
}: {
  articles: HelpArticle[];
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [copiedArticleId, setCopiedArticleId] = useState<string | null>(null);
  const [sharedArticleId, setSharedArticleId] = useState<string | null>(null);
  const [copiedArticleContentId, setCopiedArticleContentId] = useState<string | null>(null);
  const [copiedAllLinks, setCopiedAllLinks] = useState(false);
  const [copiedAllAnswers, setCopiedAllAnswers] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();
  const topics = useMemo(
    () => [...new Set(articles.map((article) => article.category))].sort(),
    [articles],
  );
  const filteredArticles = useMemo(
    () =>
      normalizedQuery
        ? articles.filter(
            (article) =>
              (topic === "all" || article.category === topic) &&
              [article.category, article.question, article.answer]
                .join(" ")
                .toLowerCase()
                .includes(normalizedQuery),
          )
        : topic === "all"
          ? articles
          : articles.filter((article) => article.category === topic),
    [articles, normalizedQuery, topic],
  );
  const hasFilters = normalizedQuery.length > 0 || topic !== "all";
  const allExpanded =
    filteredArticles.length > 0 &&
    filteredArticles.every((article) => expandedIds.has(article.id));

  async function copyArticleLink(articleId: string) {
    const url = window.location.origin + "/help#" + articleId;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedArticleId(articleId);
      window.setTimeout(() => setCopiedArticleId(null), 2000);
    } catch {
      setCopiedArticleId(null);
    }
  }

  async function shareArticle(article: HelpArticle) {
    const url = window.location.origin + "/help#" + article.id;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: article.question,
          text: "Help article: " + article.category,
          url,
        });
        setSharedArticleId(article.id);
        window.setTimeout(
          () =>
            setSharedArticleId((current) =>
              current === article.id ? null : current,
            ),
          2000,
        );
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }
    await copyArticleLink(article.id);
  }

  async function copyArticleContent(article: HelpArticle) {
    const text =
      article.question +
      "\n\n" +
      article.answer +
      "\n\nCategory: " +
      article.category;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedArticleContentId(article.id);
      window.setTimeout(() => setCopiedArticleContentId(null), 2000);
    } catch {
      setCopiedArticleContentId(null);
    }
  }

  function downloadArticle(article: HelpArticle) {
    const content =
      "# " +
      article.question +
      "\n\n" +
      article.answer +
      "\n\nCategory: " +
      article.category +
      "\n\nSource: " +
      window.location.origin +
      "/help#" +
      article.id +
      "\n";
    const blob = new Blob([content], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "help-" + article.id + ".md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  async function copyFilteredArticleLinks() {
    if (filteredArticles.length === 0) {
      return;
    }
    const text = filteredArticles
      .map(
        (article) =>
          article.question +
          " - " +
          window.location.origin +
          "/help#" +
          article.id,
      )
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllLinks(true);
      window.setTimeout(() => setCopiedAllLinks(false), 2000);
    } catch {
      setCopiedAllLinks(false);
    }
  }

  async function copyFilteredAnswers() {
    if (filteredArticles.length === 0) {
      return;
    }
    const text =
      "W3Schools help answers\n\n" +
      filteredArticles
        .map(
          (article, index) =>
            `${index + 1}. ${article.question}\n${article.answer}\nTopic: ${article.category}`,
        )
        .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllAnswers(true);
      window.setTimeout(() => setCopiedAllAnswers(false), 2000);
    } catch {
      setCopiedAllAnswers(false);
    }
  }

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
      <label
        htmlFor="help-topic-filter"
        className="mt-4 block text-sm font-semibold text-slate-700"
      >
        Filter by topic
      </label>
      <select
        id="help-topic-filter"
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 sm:w-auto"
      >
        <option value="all">All topics</option>
        {topics.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <p className="mt-3 text-xs font-semibold text-slate-500" aria-live="polite">
        Showing {filteredArticles.length} of {articles.length} help article
        {articles.length === 1 ? "" : "s"}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {hasFilters ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTopic("all");
            }}
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100"
          >
            Clear filters
          </button>
        ) : null}
        <button
          type="button"
          disabled={filteredArticles.length === 0 || allExpanded}
          onClick={() =>
            setExpandedIds((current) => {
              const next = new Set(current);
              filteredArticles.forEach((article) => next.add(article.id));
              return next;
            })
          }
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Expand all
        </button>
        <button
          type="button"
          disabled={filteredArticles.length === 0 || expandedIds.size === 0}
          onClick={() =>
            setExpandedIds((current) => {
              const next = new Set(current);
              filteredArticles.forEach((article) => next.delete(article.id));
              return next;
            })
          }
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Collapse all
        </button>
        <button
          type="button"
          disabled={filteredArticles.length === 0}
          onClick={() => window.print()}
          className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Printer aria-hidden="true" className="mr-1.5 h-4 w-4" />
          Print results
        </button>
        <button
          type="button"
          disabled={filteredArticles.length === 0}
          onClick={() => void copyFilteredArticleLinks()}
          className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Copy aria-hidden="true" className="mr-1.5 h-4 w-4" />
          {copiedAllLinks ? "Links copied" : "Copy result links"}
        </button>
        <button
          type="button"
          disabled={filteredArticles.length === 0}
          onClick={() => void copyFilteredAnswers()}
          className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Copy aria-hidden="true" className="mr-1.5 h-4 w-4" />
          {copiedAllAnswers ? "Answers copied" : "Copy result answers"}
        </button>
      </div>
      <div className="mt-4 space-y-3">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <details
              key={article.id}
              id={article.id}
              open={expandedIds.has(article.id)}
              onToggle={(event) => {
                const isOpen = event.currentTarget.open;
                setExpandedIds((current) => {
                  if (current.has(article.id) === isOpen) {
                    return current;
                  }
                  const next = new Set(current);
                  if (isOpen) {
                    next.add(article.id);
                  } else {
                    next.delete(article.id);
                  }
                  return next;
                });
              }}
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
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void copyArticleLink(article.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-white hover:text-emerald-700"
                >
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  {copiedArticleId === article.id ? "Link copied" : "Copy link"}
                </button>
                <button
                  type="button"
                  onClick={() => void shareArticle(article)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-white hover:text-emerald-700"
                >
                  <Share2 aria-hidden="true" className="h-3.5 w-3.5" />
                  {sharedArticleId === article.id
                    ? "Article shared"
                    : copiedArticleId === article.id
                      ? "Link copied"
                      : "Share article"}
                </button>
                <button
                  type="button"
                  onClick={() => void copyArticleContent(article)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-white hover:text-emerald-700"
                >
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  {copiedArticleContentId === article.id
                    ? "Article copied"
                    : "Copy article"}
                </button>
                <button
                  type="button"
                  onClick={() => downloadArticle(article)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-white hover:text-emerald-700"
                >
                  <Download aria-hidden="true" className="h-3.5 w-3.5" />
                  Download article
                </button>
              </div>
            </details>
          ))
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center text-sm text-slate-600">
            No help articles match the current search and topic filters.
          </p>
        )}
      </div>
    </>
  );
}
