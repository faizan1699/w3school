import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  BookOpen,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import CertificateCenter from "@/components/CertificateCenter";
import CertificateLookup from "@/components/CertificateLookup";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

export const metadata: Metadata = {
  title: "Certificates",
  description:
    "Earn and verify programming certificates for completed learning paths.",
};

interface CertificatesPageProps {
  searchParams: Promise<{ attemptId?: string | string[] }>;
}

export default async function CertificatesPage({
  searchParams,
}: CertificatesPageProps) {
  const { attemptId } = await searchParams;
  const initialAttemptId =
    typeof attemptId === "string" ? attemptId : undefined;

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-4 py-12 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="absolute -right-32 -top-32 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl"
        />
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-emerald-300">
            <Sparkles className="h-4 w-4" />
            Learn it. Prove it. Share it.
          </div>
          <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                Make your progress
                <span className="block text-emerald-300">officially yours.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Pass a language assessment, issue a course certificate, and
                share a link anyone can use to verify it.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <Award className="h-6 w-6 text-emerald-300" />
              <div>
                <p className="text-2xl font-black">{AVAILABLE_LANGUAGES.length}</p>
                <p className="text-xs text-slate-400">assessment paths</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <div className="mb-6">
          <CertificateLookup />
        </div>
        <CertificateCenter initialAttemptId={initialAttemptId} />
      </section>

      <section className="border-t border-slate-200 bg-white px-4 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#04AA6D]">
                Keep building your skills
              </p>
              <h2 className="mt-2 text-2xl font-black text-slate-900">
                Choose an assessment
              </h2>
            </div>
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 self-start text-sm font-bold text-emerald-700 hover:text-emerald-800 sm:self-auto"
            >
              <ShieldCheck className="h-4 w-4" />
              View learning reports
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {AVAILABLE_LANGUAGES.map((language) => (
              <article
                key={language.id}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#fbfcfe] p-4 transition hover:border-emerald-200 hover:bg-white hover:shadow-md"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl"
                  style={{ backgroundColor: `${language.color}18` }}
                  aria-hidden="true"
                >
                  {language.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {language.name}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                    <BookOpen className="h-3.5 w-3.5" />
                    {language.chaptersCount} lessons
                  </p>
                </div>
                <Link
                  href={`/quizzes/${language.slug}`}
                  aria-label={`Take ${language.name} assessment`}
                  className="rounded-full p-2 text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-950">
            Certificates are issued for assessment completion. The learner name,
            course, score, and issue date appear on the public verification
            page. This platform does not independently verify a learner&apos;s
            identity.
          </p>
        </div>
      </section>
    </main>
  );
}

// claymorphism: applied to src\app\certificates\page.tsx
