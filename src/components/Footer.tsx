import React from "react";
import Link from "next/link";
import { GitBranch, Heart } from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

export default function Footer() {
  const featuredLanguages = AVAILABLE_LANGUAGES.slice(0, 6);

  return (
    <footer className="bg-[#282A35] text-gray-300 border-t border-[#38444d] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-[#04AA6D] rounded flex items-center justify-center font-bold text-lg text-white">
                W3
              </div>
              <span className="font-bold text-lg text-white">w3schools.clone</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Practice programming with guided tutorials, interactive quizzes,
              browser-based lesson progress, cloud reports, and verifiable certificates.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
              Browse tutorials
            </h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              {featuredLanguages.map((language) => (
                <li key={language.id}>
                  <Link
                    href={`/tutorials/${language.slug}/${language.defaultChapter}`}
                    className="hover:text-[#04AA6D] transition"
                  >
                    {language.name} tutorial
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/" className="hover:text-[#04AA6D] transition">
                  View all learning paths
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
              Learning tools
            </h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li><Link href="/exercises" className="hover:text-[#04AA6D] transition">Exercises</Link></li>
              <li><Link href="/certificates" className="hover:text-[#04AA6D] transition">Certificates</Link></li>
              <li><Link href="/reports" className="hover:text-[#04AA6D] transition">Learning reports</Link></li>
              <li><Link href="/progress" className="hover:text-[#04AA6D] transition">Learning progress</Link></li>
              <li><Link href="/bookmarks" className="hover:text-[#04AA6D] transition">Saved lessons</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
              Repository
            </h4>
            <p className="text-xs text-gray-400 mb-3">
              Explore the source code and follow project changes on GitHub.
            </p>
            <a
              href="https://github.com/faizan1699/w3school"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-semibold bg-[#1d2a35] hover:bg-[#04AA6D] text-white px-3 py-2 rounded transition"
            >
              <GitBranch className="w-4 h-4" />
              <span>faizan1699/w3school</span>
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>© {new Date().getFullYear()} W3Schools Learning Platform.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Built with Next.js & Tailwind CSS for</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 mx-1" />
            <span>Faizan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
