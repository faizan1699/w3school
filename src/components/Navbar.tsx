"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X, BookOpen, Code, Award, Bookmark, ChartNoAxesColumnIncreasing, ClipboardList } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import TutorialSearch from "@/components/TutorialSearch";
import { useLearningState } from "@/components/LearningStateProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useLearningState();

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if (
        (!event.ctrlKey && !event.metaKey) ||
        event.altKey ||
        event.shiftKey ||
        event.key.toLowerCase() !== "k"
      ) {
        return;
      }

      const searchInput = Array.from(
        document.querySelectorAll<HTMLInputElement>("[data-tutorial-search]"),
      ).find((input) => input.getClientRects().length > 0 && !input.disabled);

      if (searchInput) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    };

    document.addEventListener("keydown", handleSearchShortcut);
    return () => document.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#282A35] text-white shadow-md">
      {/* Top Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo & Main Nav */}
          <div className="flex items-center space-x-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-[#04AA6D] rounded flex items-center justify-center font-bold text-2xl text-white tracking-tighter group-hover:bg-[#059862] transition">
                W3
              </div>
              <span className="font-bold text-xl tracking-tight hidden sm:inline-block">
                w3schools<span className="text-[#04AA6D]">.clone</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
              <Link
                href="/tutorials/python/python-intro"
                className="px-3 py-2 rounded hover:bg-[#1d2a35] hover:text-[#04AA6D] transition flex items-center space-x-1"
              >
                <BookOpen className="w-4 h-4" />
                <span>Tutorials</span>
              </Link>
              <Link
                href="/exercises"
                className="px-3 py-2 rounded hover:bg-[#1d2a35] hover:text-[#04AA6D] transition flex items-center space-x-1"
              >
                <Code className="w-4 h-4" />
                <span>Exercises</span>
              </Link>
              <Link
                href="/certificates"
                className="px-3 py-2 rounded hover:bg-[#1d2a35] hover:text-[#04AA6D] transition flex items-center space-x-1"
              >
                <Award className="w-4 h-4" />
                <span>Certificates</span>
              </Link>
              <Link
                href="/reports"
                className="px-3 py-2 rounded hover:bg-[#1d2a35] hover:text-[#04AA6D] transition flex items-center space-x-1"
              >
                <ClipboardList className="w-4 h-4" />
                <span>Reports</span>
              </Link>
              <Link
                href="/progress"
                className="flex items-center space-x-1 rounded px-3 py-2 transition hover:bg-[#1d2a35] hover:text-[#04AA6D]"
              >
                <ChartNoAxesColumnIncreasing className="h-4 w-4" />
                <span>Progress</span>
              </Link>
              <Link
                href="/bookmarks"
                className="flex items-center space-x-1 rounded px-3 py-2 transition hover:bg-[#1d2a35] hover:text-[#04AA6D]"
              >
                <Bookmark className="h-4 w-4" />
                <span>Saved</span>
              </Link>
            </nav>
          </div>

          {/* Search bar & Action Buttons */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              className="rounded-full p-2 text-gray-300 transition hover:bg-[#1d2a35] hover:text-white"
            >
              {theme === "light" ? (
                <Moon aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Sun aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
            <TutorialSearch
              className="hidden w-64 lg:block"
              inputClassName="w-full rounded-full bg-[#1d2a35] py-2 pl-4 pr-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#04AA6D]"
              placeholder="Search tutorials..."
            />

            <a
              href="https://github.com/faizan1699/w3school"
              target="_blank"
              rel="noreferrer"
              className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full transition shadow"
            >
              GitHub
            </a>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded hover:bg-[#1d2a35] text-gray-300"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Sub Navbar: Languages Bar */}
      <div className="bg-[#1d2a35] border-t border-[#38444d] overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 flex items-center space-x-1 text-xs font-semibold py-1">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded whitespace-nowrap transition ${
              pathname === "/" ? "bg-[#04AA6D] text-white" : "hover:bg-[#282a35] text-gray-200"
            }`}
          >
            HOME
          </Link>

          {AVAILABLE_LANGUAGES.map((lang) => {
            const isActive = pathname.startsWith(`/tutorials/${lang.slug}`);
            const isCompleted = lang.status === "completed";

            return (
              <Link
                key={lang.id}
                href={`/tutorials/${lang.slug}/${lang.defaultChapter}`}
                className={`px-3 py-1.5 rounded whitespace-nowrap transition flex items-center space-x-1.5 ${
                  isActive
                    ? "bg-[#04AA6D] text-white"
                    : isCompleted
                    ? "hover:bg-[#282a35] text-white font-bold"
                    : "text-gray-400 hover:text-gray-200 hover:bg-[#282a35]"
                }`}
              >
                <span>{lang.name.toUpperCase()}</span>
                {isCompleted && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#282a35] border-t border-[#38444d] px-4 py-4 space-y-2">
          <TutorialSearch
            inputClassName="w-full rounded-lg bg-[#1d2a35] py-2.5 pl-4 pr-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#04AA6D]"
            placeholder="Search any tutorial..."
          />
          <div className="grid grid-cols-2 gap-2">
            <Link href="/exercises" onClick={() => setMobileMenuOpen(false)} className="rounded bg-[#1d2a35] p-2 text-sm text-gray-200 hover:bg-[#04AA6D]">Exercises</Link>
            <Link href="/certificates" onClick={() => setMobileMenuOpen(false)} className="rounded bg-[#1d2a35] p-2 text-sm text-gray-200 hover:bg-[#04AA6D]">Certificates</Link>
            <Link href="/reports" onClick={() => setMobileMenuOpen(false)} className="rounded bg-[#1d2a35] p-2 text-sm text-gray-200 hover:bg-[#04AA6D]">Reports</Link>
            <Link href="/progress" onClick={() => setMobileMenuOpen(false)} className="rounded bg-[#1d2a35] p-2 text-sm text-gray-200 hover:bg-[#04AA6D]">Progress</Link>
            <Link href="/bookmarks" onClick={() => setMobileMenuOpen(false)} className="rounded bg-[#1d2a35] p-2 text-sm text-gray-200 hover:bg-[#04AA6D]">Saved lessons</Link>
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Languages</div>
          <div className="grid grid-cols-2 gap-2">
            {AVAILABLE_LANGUAGES.map((lang) => (
              <Link
                key={lang.id}
                href={`/tutorials/${lang.slug}/${lang.defaultChapter}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-2 p-2 rounded bg-[#1d2a35] text-sm text-gray-200 hover:bg-[#04AA6D] hover:text-white"
              >
                <span>{lang.icon}</span>
                <span>{lang.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
