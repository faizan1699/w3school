"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Chapter } from "@/types/tutorial";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { useLearningState } from "@/components/LearningStateProvider";

interface SidebarProps {
  languageSlug: string;
  chapters: Chapter[];
}

export default function Sidebar({ languageSlug, chapters }: SidebarProps) {
  const pathname = usePathname();
  const { completedChapters } = useLearningState();

  // Group chapters by section
  const sections = useMemo(
    () =>
      chapters.reduce((acc, chap) => {
        if (!acc[chap.section]) {
          acc[chap.section] = [];
        }
        acc[chap.section].push(chap);
        return acc;
      }, {} as Record<string, Chapter[]>),
    [chapters],
  );

  return (
    <aside className="w-64 bg-white/70 backdrop-blur-xl border-r border-white/60 min-h-[calc(100vh-88px)] flex-shrink-0 p-4 overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900 capitalize tracking-tight flex items-center space-x-2">
          <span>{languageSlug} Tutorial</span>
        </h2>
        <div className="text-xs text-gray-500 mt-1 flex items-center space-x-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#04AA6D]" />
          <span>{chapters.length} Interactive Lessons</span>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(sections).map(([sectionTitle, sectionChapters]) => (
          <div key={sectionTitle}>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              {sectionTitle}
            </div>
            <ul className="space-y-0.5">
              {sectionChapters.map((chap) => {
                const targetUrl = `/tutorials/${languageSlug}/${chap.slug}`;
                const isActive = pathname === targetUrl;

                return (
                  <li key={chap.id}>
                    <Link
                      href={targetUrl}
                      className={`block px-3 py-1.5 text-sm rounded font-medium transition ${
                        isActive
                          ? "bg-[#04AA6D] text-white shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]"
                          : "text-gray-700 hover:bg-[#E7E9EB] hover:text-black"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="truncate">{chap.title}</span>
                        {completedChapters.has(chap.slug) ? (
                          <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                        ) : (
                          isActive && <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
                        )}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}

// claymorphism: applied to src\components\Sidebar.tsx
