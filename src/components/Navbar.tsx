"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Bookmark,
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  Code2,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import TutorialSearch from "@/components/TutorialSearch";
import { useLearningState } from "@/components/LearningStateProvider";

const primaryLinks = [
  { href: "/tutorials/python/python-intro", label: "Learn", icon: BookOpen },
  { href: "/exercises", label: "Practice", icon: Code2 },
  { href: "/progress", label: "Progress", icon: ChartNoAxesColumnIncreasing },
  { href: "/certificates", label: "Certificates", icon: Award },
];

const learningLinks = [
  { href: "/reports", label: "Reports", icon: ClipboardList },
  { href: "/bookmarks", label: "Saved lessons", icon: Bookmark },
];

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

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 text-slate-800 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center gap-5 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-sm font-black tracking-tight text-white shadow-sm shadow-emerald-900/20 transition group-hover:bg-emerald-700">
            W3
          </span>
          <span className="text-[17px] font-extrabold tracking-tight text-slate-900">
            w3schools<span className="text-emerald-600">.clone</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {primaryLinks.map(({ href, label, icon: Icon }) => {
            const active =
              (label === "Learn" && pathname.startsWith("/tutorials")) ||
              (label !== "Learn" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
          <div className="mx-1 h-5 w-px bg-slate-200" />
          {learningLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
              className={`rounded-lg px-2.5 py-2 text-sm font-medium transition ${
                pathname.startsWith(href)
                  ? "text-emerald-800"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden w-full max-w-[15rem] lg:block">
          <TutorialSearch
            className="w-full"
            inputClassName="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-emerald-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
            placeholder="Search lessons..."
          />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
          >
            {theme === "light" ? (
              <Moon aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Sun aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
          <a
            href="https://github.com/faizan1699/w3school"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 sm:inline-flex"
          >
            GitHub
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 xl:hidden"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Menu aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <nav
        aria-label="Learning paths"
        className="hidden overflow-x-auto border-t border-slate-100 bg-slate-50/80 md:block"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 py-1.5 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`mr-1 rounded-lg px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
              pathname === "/"
                ? "bg-emerald-600 text-white"
                : "text-slate-500 hover:bg-white hover:text-slate-900"
            }`}
          >
            Home
          </Link>
          {AVAILABLE_LANGUAGES.map((language) => {
            const active = pathname.startsWith(`/tutorials/${language.slug}`);
            return (
              <Link
                key={language.id}
                href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? "bg-white text-emerald-800 shadow-sm ring-1 ring-slate-200"
                    : "text-slate-500 hover:bg-white hover:text-slate-900"
                }`}
              >
                {language.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="max-h-[calc(100vh-4.25rem)] overflow-y-auto border-t border-slate-200 bg-white p-4 shadow-xl xl:hidden">
          <div className="mb-4">
            <TutorialSearch
              className="w-full"
              inputClassName="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
              placeholder="Search any lesson..."
            />
          </div>
          <nav aria-label="Mobile main navigation" className="grid grid-cols-2 gap-2">
            {[...primaryLinks, ...learningLinks].map(
              ({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMobileMenu}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {label}
                </Link>
              ),
            )}
          </nav>
          <div className="mb-2 mt-5 text-xs font-bold uppercase tracking-wider text-slate-400">
            Learning paths
          </div>
          <div className="grid grid-cols-2 gap-2">
            {AVAILABLE_LANGUAGES.map((language) => (
              <Link
                key={language.id}
                href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                onClick={closeMobileMenu}
                className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                <span aria-hidden="true">{language.icon}</span>
                {language.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
