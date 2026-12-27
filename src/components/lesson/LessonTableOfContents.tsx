"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, List } from "lucide-react";
import ContentCard from "./ContentCard";

export default function LessonTableOfContents({
  items,
}: {
  items: { id: string; heading: string }[];
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function copySectionLink(id: string) {
    const url = window.location.origin + window.location.pathname + "#" + id;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(
        () => setCopiedId((current) => (current === id ? null : current)),
        2000,
      );
    } catch {
      setCopiedId(null);
    }
  }

  useEffect(() => {
    if (items.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -65% 0px", threshold: [0, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  return (
    <ContentCard className="mb-10 space-y-3">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
        <List aria-hidden="true" className="h-4 w-4" />
        On this page
      </p>
      <ul className="grid gap-1.5 sm:grid-cols-2">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id} className="flex items-start gap-1">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex flex-1 items-start gap-2 rounded-lg px-2 py-1.5 text-sm transition ${
                  isActive
                    ? "bg-emerald-50 font-semibold text-emerald-800"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                <ArrowRight
                  aria-hidden="true"
                  className={`mt-1 h-3.5 w-3.5 shrink-0 transition ${
                    isActive ? "text-emerald-600" : "text-emerald-500"
                  }`}
                />
                {item.heading}
              </a>
              <button
                type="button"
                onClick={() => void copySectionLink(item.id)}
                aria-label={
                  copiedId === item.id
                    ? `Section link copied for ${item.heading}`
                    : `Copy link to ${item.heading}`
                }
                title="Copy section link"
                className="mt-0.5 shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                {copiedId === item.id ? (
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </ContentCard>
  );
}
