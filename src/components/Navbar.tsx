"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Globe, Moon, Sun, Menu, X, BookOpen, Code, Award } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLanguages = AVAILABLE_LANGUAGES.filter((lang) =>
    lang.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            </nav>
          </div>

          {/* Search bar & Action Buttons */}
          <div className="flex items-center space-x-3">
            <div className="relative hidden lg:block w-64">
              <input
                type="text"
                placeholder="Search tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1d2a35] text-white placeholder-gray-400 text-sm rounded-full pl-9 pr-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#04AA6D]"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>

            <a
              href="https://github.com/faizan1699/w3school"
              target="_blank"
              rel="noreferrer"
              className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full transition shadow"
            >
              GitHub Sync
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
