import React from "react";
import Link from "next/link";
import { GitBranch, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#282A35] text-gray-300 border-t border-[#38444d] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-[#04AA6D] rounded flex items-center justify-center font-bold text-lg text-white">
                W3
              </div>
              <span className="font-bold text-lg text-white">w3schools.clone</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              An automated, progressive learning platform built with Next.js. Expanding language guides day by day with interactive coding sandboxes and automated GitHub sync.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
              Top Tutorials
            </h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>
                <Link href="/tutorials/python/python-intro" className="hover:text-[#04AA6D] transition">
                  Python Tutorial (Live)
                </Link>
              </li>
              <li>
                <span className="text-gray-500">JavaScript Tutorial (Next)</span>
              </li>
              <li>
                <span className="text-gray-500">HTML & CSS Tutorial (Upcoming)</span>
              </li>
              <li>
                <span className="text-gray-500">SQL Database Tutorial (Upcoming)</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
              Automation Roadmap
            </h4>
            <ul className="space-y-1.5 text-xs text-gray-400">
              <li>• Day 1: Python Complete Guide</li>
              <li>• Day 2: JavaScript Modern Guide</li>
              <li>• Day 3: HTML5 Foundations</li>
              <li>• Day 4: CSS3 Styling & Flexbox</li>
              <li>• Hourly Auto-Merge & Push to GitHub</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-3">
              Repository
            </h4>
            <p className="text-xs text-gray-400 mb-3">
              Synced directly with GitHub repository with automated feature branching.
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
          <p>© {new Date().getFullYear()} W3Schools Next.js Learning Platform. All rights reserved.</p>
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
