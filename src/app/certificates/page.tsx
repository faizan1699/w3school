import React from "react";
import Link from "next/link";
import { Award, CheckCircle, ArrowRight } from "lucide-react";

export default function CertificatesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 text-center">
      <div className="w-16 h-16 bg-[#04AA6D] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow">
        <Award className="w-8 h-8" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
        W3Schools Certification Program
      </h1>
      <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base mb-8">
        Validate your skills and boost your developer career with official certificates completed directly within our automated tutorial system.
      </p>

      <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-md max-w-lg mx-auto text-left space-y-4">
        <h3 className="font-bold text-lg text-gray-900">Python Certified Developer</h3>
        <ul className="text-xs sm:text-sm text-gray-600 space-y-2">
          <li className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-[#04AA6D]" />
            <span>Complete all 16 Python interactive tutorial chapters</span>
          </li>
          <li className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-[#04AA6D]" />
            <span>Pass all in-chapter code exercises</span>
          </li>
          <li className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 text-[#04AA6D]" />
            <span>Execute verified tests in the interactive code runner</span>
          </li>
        </ul>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <Link
            href="/tutorials/python/python-intro"
            className="bg-[#04AA6D] hover:bg-[#059862] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded transition"
          >
            Start Python Certification »
          </Link>
          <span className="text-xs text-gray-400 font-mono">Day 1 Track</span>
        </div>
      </div>
    </div>
  );
}
