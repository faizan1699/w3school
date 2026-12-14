import type { Metadata } from "next";
import Link from "next/link";
import { CircleHelp, CloudOff, Home } from "lucide-react";
import ContentCard from "@/components/lesson/ContentCard";
import OfflineManager from "@/components/OfflineManager";

export const metadata: Metadata = {
  title: "Offline",
  description:
    "Stay productive without an internet connection. Cached lessons and saved progress are still available.",
};

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 py-16 sm:py-20">
      <ContentCard className="text-center">
        <CloudOff
          aria-hidden="true"
          className="mx-auto h-12 w-12 text-amber-500"
        />
        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-900">
          You are offline
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
          This page has not been cached yet. Lessons you have already opened,
          bookmarks, notes, and progress stored in this browser still work
          without an internet connection.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-400"
          >
            <Home aria-hidden="true" className="h-4 w-4" />
            Go to home
          </Link>
          <Link
            href="/help"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            <CircleHelp aria-hidden="true" className="h-4 w-4" />
            Help center
          </Link>
        </div>
        <OfflineManager />
      </ContentCard>
    </main>
  );
}
