"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  Printer,
  RotateCcw,
  Search,
  Share2,
  ShieldCheck,
  X,
} from "lucide-react";
import { copyText } from "@/lib/clipboard";
import { getLearnerId } from "@/lib/learner-id";
import type { CertificateSummary } from "@/types/certificate";
import type { QuizAttemptSummary } from "@/types/quiz";
import { AVAILABLE_LANGUAGES } from "@/data/languages";

interface CertificateCenterProps {
  initialAttemptId?: string;
}

type CertificateScoreFilter = "all" | "90-plus" | "80-89" | "75-79";

function isQuizAttempt(value: unknown): value is QuizAttemptSummary {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "attemptId" in value &&
    typeof value.attemptId === "string" &&
    "language" in value &&
    typeof value.language === "string" &&
    "score" in value &&
    typeof value.score === "number" &&
    "correctCount" in value &&
    typeof value.correctCount === "number" &&
    "totalQuestions" in value &&
    typeof value.totalQuestions === "number" &&
    "passed" in value &&
    typeof value.passed === "boolean" &&
    "attemptedAt" in value &&
    typeof value.attemptedAt === "string"
  );
}

function isCertificate(value: unknown): value is CertificateSummary {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "certificateId" in value &&
    typeof value.certificateId === "string" &&
    "attemptId" in value &&
    typeof value.attemptId === "string" &&
    "learnerName" in value &&
    typeof value.learnerName === "string" &&
    "language" in value &&
    typeof value.language === "string" &&
    "score" in value &&
    typeof value.score === "number" &&
    "issuedAt" in value &&
    typeof value.issuedAt === "string"
  );
}

function readList<T>(
  value: unknown,
  key: "attempts" | "certificates",
  isItem: (item: unknown) => item is T,
): T[] | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const list = Reflect.get(value, key);
  if (!Array.isArray(list) || !list.every(isItem)) {
    return null;
  }
  return list;
}

function readErrorMessage(value: unknown): string | null {
  if (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof value.error === "string"
  ) {
    return value.error;
  }
  return null;
}

function readCertificate(value: unknown): CertificateSummary | null {
  return isCertificate(value) ? value : null;
}

export default function CertificateCenter({
  initialAttemptId = "",
}: CertificateCenterProps) {
  const [learnerId, setLearnerId] = useState("");
  const [attempts, setAttempts] = useState<QuizAttemptSummary[]>([]);
  const [certificates, setCertificates] = useState<CertificateSummary[]>([]);
  const [selectedAttemptId, setSelectedAttemptId] = useState(initialAttemptId);
  const [learnerName, setLearnerName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [disclosureAccepted, setDisclosureAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isIssuing, setIsIssuing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copiedCertificateId, setCopiedCertificateId] = useState<string | null>(
    null,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAllLinks, setCopiedAllLinks] = useState(false);
  const [copiedAllIds, setCopiedAllIds] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [certificateQuery, setCertificateQuery] = useState("");
  const [certificateLanguage, setCertificateLanguage] = useState("all");
  const [certificateScore, setCertificateScore] =
    useState<CertificateScoreFilter>("all");
  const [certificateSort, setCertificateSort] = useState<"newest" | "oldest" | "highest">("newest");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const existingAttemptIds = new Set(
    certificates.map((certificate) => certificate.attemptId),
  );
  const eligibleAttempts = attempts.filter(
    (attempt) => attempt.passed && !existingAttemptIds.has(attempt.attemptId),
  );
  const isNameInvalid =
    nameTouched &&
    (learnerName.trim().length < 2 || learnerName.trim().length > 100);

  useEffect(() => {
    let isCurrent = true;

    async function loadCertificates() {
      try {
        const id = getLearnerId();
        const [attemptResponse, certificateResponse] = await Promise.all([
          fetch(`/api/reports?learnerId=${encodeURIComponent(id)}`, {
            cache: "no-store",
          }),
          fetch(`/api/certificates?learnerId=${encodeURIComponent(id)}`, {
            cache: "no-store",
          }),
        ]);
        const [attemptPayload, certificatePayload]: unknown[] =
          await Promise.all([attemptResponse.json(), certificateResponse.json()]);

        if (!attemptResponse.ok) {
          throw new Error(
            readErrorMessage(attemptPayload) ??
              "Your quiz results could not be loaded.",
          );
        }
        if (!certificateResponse.ok) {
          throw new Error(
            readErrorMessage(certificatePayload) ??
              "Your certificates could not be loaded.",
          );
        }

        const loadedAttempts = readList(
          attemptPayload,
          "attempts",
          isQuizAttempt,
        );
        const loadedCertificates = readList(
          certificatePayload,
          "certificates",
          isCertificate,
        );
        if (!loadedAttempts || !loadedCertificates) {
          throw new Error("The certificate service returned invalid data.");
        }

        if (isCurrent) {
          setLearnerId(id);
          setAttempts(loadedAttempts);
          setCertificates(loadedCertificates);

          const issuedAttemptIds = new Set(
            loadedCertificates.map((certificate) => certificate.attemptId),
          );
          const eligible = loadedAttempts.filter(
            (attempt) => attempt.passed && !issuedAttemptIds.has(attempt.attemptId),
          );
          const requestedAttempt = eligible.find(
            (attempt) => attempt.attemptId === initialAttemptId,
          );
          setSelectedAttemptId(
            requestedAttempt?.attemptId ?? eligible[0]?.attemptId ?? "",
          );
        }
      } catch (loadError) {
        if (isCurrent) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Your certificates could not be loaded.",
          );
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    void loadCertificates();
    return () => {
      isCurrent = false;
    };
  }, [initialAttemptId]);

  const normalizedCertificateQuery = certificateQuery.trim().toLowerCase();
  const certificateLanguageOptions = Array.from(
    new Set(certificates.map((certificate) => certificate.language)),
  ).sort((left, right) => {
    const leftName =
      AVAILABLE_LANGUAGES.find((item) => item.slug === left)?.name ?? left;
    const rightName =
      AVAILABLE_LANGUAGES.find((item) => item.slug === right)?.name ?? right;
    return leftName.localeCompare(rightName);
  });
  const filteredCertificates = certificates.filter((certificate) => {
    const language = AVAILABLE_LANGUAGES.find(
      (item) => item.slug === certificate.language,
    );
    const matchesLanguage =
      certificateLanguage === "all" ||
      certificate.language === certificateLanguage;
    const matchesScore =
      certificateScore === "all" ||
      (certificateScore === "90-plus" && certificate.score >= 90) ||
      (certificateScore === "80-89" &&
        certificate.score >= 80 &&
        certificate.score < 90) ||
      (certificateScore === "75-79" &&
        certificate.score >= 75 &&
        certificate.score < 80);
    return (
      matchesLanguage &&
      matchesScore &&
      (!normalizedCertificateQuery ||
        [
          language?.name ?? certificate.language,
          certificate.learnerName,
          certificate.certificateId,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedCertificateQuery))
    );
  });

  const sortedCertificates = [...filteredCertificates].sort((left, right) => {
    if (certificateSort === "highest") {
      return (
        right.score - left.score ||
        Date.parse(right.issuedAt) - Date.parse(left.issuedAt)
      );
    }
    const difference = Date.parse(right.issuedAt) - Date.parse(left.issuedAt);
    return certificateSort === "oldest" ? -difference : difference;
  });

  const hasCertificateFilters =
    normalizedCertificateQuery.length > 0 ||
    certificateLanguage !== "all" ||
    certificateScore !== "all" ||
    certificateSort !== "newest";

  function resetCertificateFilters() {
    setCertificateQuery("");
    setCertificateLanguage("all");
    setCertificateScore("all");
    setCertificateSort("newest");
  }

  function handleExportCertificates() {
    if (sortedCertificates.length === 0) {
      return;
    }
    const escapeCsv = (value: string) => '"' + value.replaceAll('"', '""') + '"';
    const rows = [["Certificate ID", "Language", "Learner", "Score", "Issued at"]];
    for (const certificate of sortedCertificates) {
      const language = AVAILABLE_LANGUAGES.find(
        (item) => item.slug === certificate.language,
      );
      rows.push([
        certificate.certificateId,
        language?.name ?? certificate.language,
        certificate.learnerName,
        String(certificate.score),
        new Date(certificate.issuedAt).toISOString(),
      ]);
    }
    const csv = rows.map((row) => row.map(escapeCsv).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "w3school-certificates-" + new Date().toISOString().slice(0, 10) + ".csv";
    anchor.click();
    URL.revokeObjectURL(url);
    setActionMessage("Certificate list exported as CSV.");
  }

  async function handleIssue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedAttemptId || !disclosureAccepted || isIssuing) {
      return;
    }

    setError(null);
    setSuccess(null);
    setIsIssuing(true);
    try {
      const response = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          learnerId,
          attemptId: selectedAttemptId,
          learnerName,
        }),
      });
      const payload: unknown = await response.json();

      if (!response.ok) {
        throw new Error(
          readErrorMessage(payload) ??
            "Your certificate could not be issued. Please try again.",
        );
      }

      const certificate = readCertificate(payload);
      if (!certificate) {
        throw new Error("The certificate service returned invalid data.");
      }

      setCertificates((current) => [
        certificate,
        ...current.filter(
          (item) => item.certificateId !== certificate.certificateId,
        ),
      ]);
      setLearnerName("");
      setNameTouched(false);
      setDisclosureAccepted(false);
      setSelectedAttemptId("");
      setSuccess("Your certificate has been issued and is ready to verify.");
    } catch (issueError) {
      setError(
        issueError instanceof Error
          ? issueError.message
          : "Your certificate could not be issued. Please try again.",
      );
    } finally {
      setIsIssuing(false);
    }
  }

  function certificateUrl(certificateId: string): string {
    return `${window.location.origin}/certificates/verify/${certificateId}`;
  }

  async function copyCertificateLink(certificateId: string) {
    const didCopy = await copyText(certificateUrl(certificateId));
    setCopiedCertificateId(didCopy ? certificateId : null);
    setActionMessage(
      didCopy
        ? "Verification link copied to your clipboard."
        : "The link could not be copied. Open the certificate and copy its address.",
    );
  }

  async function copyCertificateId(certificateId: string) {
    const didCopy = await copyText(certificateId);
    setCopiedId(didCopy ? certificateId : null);
    setActionMessage(
      didCopy
        ? "Certificate ID copied to your clipboard."
        : "The certificate ID could not be copied. Select it from the verification page.",
    );
  }

  async function copyVisibleCertificateLinks() {
    if (sortedCertificates.length === 0) {
      return;
    }
    const text = sortedCertificates
      .map((certificate) => {
        const language = AVAILABLE_LANGUAGES.find(
          (item) => item.slug === certificate.language,
        );
        return (
          (language?.name ?? certificate.language) +
          " certificate (" +
          certificate.learnerName +
          ") - " +
          certificateUrl(certificate.certificateId)
        );
      })
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllLinks(true);
      window.setTimeout(() => setCopiedAllLinks(false), 2000);
    } catch {
      setCopiedAllLinks(false);
    }
  }

  async function copyVisibleCertificateIds() {
    if (sortedCertificates.length === 0) {
      return;
    }
    const text = sortedCertificates
      .map((certificate) => certificate.certificateId)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAllIds(true);
      window.setTimeout(() => setCopiedAllIds(false), 2000);
    } catch {
      setCopiedAllIds(false);
    }
  }

  async function copyVisibleCertificateSummary() {
    if (filteredCertificates.length === 0) {
      return;
    }
    const languageCount = new Set(
      filteredCertificates.map((certificate) => certificate.language),
    ).size;
    const highestScore = Math.max(
      ...filteredCertificates.map((certificate) => certificate.score),
    );
    const summary =
      "W3Schools certificates: " +
      filteredCertificates.length +
      " shown across " +
      languageCount +
      " language" +
      (languageCount === 1 ? "" : "s") +
      ", highest score " +
      highestScore +
      "%.";
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  }

  async function shareCertificate(certificateId: string) {
    const url = certificateUrl(certificateId);
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Verified course certificate",
          text: "Verify this course certificate.",
          url,
        });
        setActionMessage("Certificate shared.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    await copyCertificateLink(certificateId);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <section className="h-fit print:hidden rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <Award className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-bold text-slate-900">Earn a certificate</h2>
            <p className="text-xs text-slate-500">
              One certificate for each passed quiz
            </p>
          </div>
        </div>

        {error && (
          <p
            id="certificate-error"
            role="alert"
            aria-live="assertive"
            className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800"
          >
            {error}
          </p>
        )}
        {success && (
          <p
            role="status"
            className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800"
          >
            {success}
          </p>
        )}

        {isLoading ? (
          <p className="mt-5 text-sm text-slate-500">
            Loading your passed assessments...
          </p>
        ) : eligibleAttempts.length > 0 ? (
          <form onSubmit={handleIssue} className="mt-5 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">
              Passed quiz
              <select
                value={selectedAttemptId}
                onChange={(event) => setSelectedAttemptId(event.target.value)}
                required
                aria-required="true"
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              >
                <option value="" disabled>
                  Select a passed quiz
                </option>
                {eligibleAttempts.map((attempt) => {
                  const language = AVAILABLE_LANGUAGES.find(
                    (item) => item.slug === attempt.language,
                  );
                  return (
                    <option key={attempt.attemptId} value={attempt.attemptId}>
                      {language?.name ?? attempt.language} - {attempt.score}% (
                      {new Date(attempt.attemptedAt).toLocaleDateString()})
                    </option>
                  );
                })}
              </select>
            </label>

            <label className="block text-sm font-semibold text-slate-700">
              Name to display
              <input
                type="text"
                required
                aria-required="true"
                aria-invalid={isNameInvalid}
                aria-describedby="certificate-name-help"
                minLength={2}
                maxLength={100}
                value={learnerName}
                onChange={(event) => setLearnerName(event.target.value)}
                onBlur={() => setNameTouched(true)}
                autoComplete="name"
                placeholder="Your name"
                className={`mt-2 w-full rounded-2xl border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                  isNameInvalid
                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                    : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-100"
                }`}
              />
              <span
                id="certificate-name-help"
                className={`mt-1 block text-xs ${
                  isNameInvalid ? "font-semibold text-red-700" : "text-slate-500"
                }`}
              >
                {isNameInvalid
                  ? "Enter a name between 2 and 100 characters."
                  : "This name will appear on the public certificate."}
              </span>
            </label>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3">
              <label className="flex items-start gap-2.5 text-xs leading-5 text-amber-950">
                <input
                  type="checkbox"
                  checked={disclosureAccepted}
                  onChange={(event) =>
                    setDisclosureAccepted(event.target.checked)
                  }
                  required
                  aria-required="true"
                  className="mt-1 accent-[#04AA6D]"
                />
                <span>
                  I understand that my displayed name, course, score, and
                  issuance date will be visible to anyone with the public
                  verification link.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={
                !learnerId ||
                !selectedAttemptId ||
                !disclosureAccepted ||
                isIssuing
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#04AA6D] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#059862] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isIssuing ? "Issuing certificate..." : "Issue certificate"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        ) : (
          <div className="mt-5 rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">
              No eligible assessments found
            </p>
            <p className="mt-1 text-sm leading-5 text-slate-600">
              Pass a language quiz with at least 75% to unlock a certificate.
            </p>
            <Link
              href="/exercises"
              className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-emerald-700"
            >
              Find a quiz
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-slate-900">Your certificates</h2>
            <p className="mt-1 text-sm text-slate-500">
              Publicly verifiable certificates issued to this browser
            </p>
          </div>
          <ShieldCheck className="h-5 w-5 text-emerald-700" />
        </div>

        {actionMessage && (
          <p
            role="status"
            aria-live="polite"
            className="mt-4 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800"
          >
            {actionMessage}
          </p>
        )}

        {certificates.length > 0 ? (
          <>
            <div className="mt-4 print:hidden">
              <label className="relative block">
                <span className="sr-only">Search certificates</span>
                <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={certificateQuery}
                  onChange={(event) => setCertificateQuery(event.target.value)}
                  placeholder="Search certificates by language, name, or ID..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                />
                {certificateQuery ? (
                  <button
                    type="button"
                    onClick={() => setCertificateQuery("")}
                    aria-label="Clear certificate search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                ) : null}
              </label>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                  Language
                  <select
                    value={certificateLanguage}
                    onChange={(event) => setCertificateLanguage(event.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">All languages</option>
                    {certificateLanguageOptions.map((slug) => (
                      <option key={slug} value={slug}>
                        {AVAILABLE_LANGUAGES.find((item) => item.slug === slug)?.name ?? slug}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                  Score
                  <select
                    value={certificateScore}
                    onChange={(event) =>
                      setCertificateScore(event.target.value as CertificateScoreFilter)
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">All scores</option>
                    <option value="90-plus">90% and above</option>
                    <option value="80-89">80-89%</option>
                    <option value="75-79">75-79%</option>
                  </select>
                </label>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-500" aria-live="polite">
                  Showing {filteredCertificates.length} of {certificates.length} certificates
                </p>
                {hasCertificateFilters ? (
                  <button
                    type="button"
                    onClick={resetCertificateFilters}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                  >
                    <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                    Reset filters
                  </button>
                ) : null}
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  Sort
                  <select
                    value={certificateSort}
                    onChange={(event) =>
                      setCertificateSort(
                        event.target.value as "newest" | "oldest" | "highest",
                      )
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="highest">Highest score</option>
                  </select>
                </label>
                <button
                  type="button"
                  onClick={handleExportCertificates}
                  disabled={filteredCertificates.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download aria-hidden="true" className="h-3.5 w-3.5" />
                  Export CSV
                </button>
                <button
                  type="button"
                  onClick={() => void copyVisibleCertificateLinks()}
                  disabled={filteredCertificates.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  {copiedAllLinks ? "Links copied" : "Copy links"}
                </button>
                <button
                  type="button"
                  onClick={() => void copyVisibleCertificateIds()}
                  disabled={filteredCertificates.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  {copiedAllIds ? "IDs copied" : "Copy IDs"}
                </button>
                <button
                  type="button"
                  onClick={() => void copyVisibleCertificateSummary()}
                  disabled={filteredCertificates.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  {copiedSummary ? "Summary copied" : "Copy summary"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  disabled={filteredCertificates.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Printer aria-hidden="true" className="h-3.5 w-3.5" />
                  Print list
                </button>
              </div>
            </div>
            {filteredCertificates.length > 0 ? (
              <ul className="mt-5 space-y-3">
                {sortedCertificates.map((certificate) => {
              const language = AVAILABLE_LANGUAGES.find(
                (item) => item.slug === certificate.language,
              );
              return (
                <li
                  key={certificate.certificateId}
                  className="flex flex-col gap-3 rounded-2xl border border-white/70 bg-slate-50 p-4 sm:flex-row sm:items-center"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-xl shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]">
                    {language?.icon ?? "ðŸ…"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-slate-900">
                      {language?.name ?? certificate.language} Certificate
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {certificate.learnerName} Â· {certificate.score}% Â·{" "}
                      {new Date(certificate.issuedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 print:hidden">
                    <button
                      type="button"
                      onClick={() => void copyCertificateLink(certificate.certificateId)}
                      aria-label={`Copy verification link for ${language?.name ?? certificate.language} certificate`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/70 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                    >
                      {copiedCertificateId === certificate.certificateId ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedCertificateId === certificate.certificateId
                        ? "Copied"
                        : "Copy"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void copyCertificateId(certificate.certificateId)}
                      aria-label={`Copy certificate ID for ${language?.name ?? certificate.language} certificate`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/70 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                    >
                      {copiedId === certificate.certificateId ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === certificate.certificateId ? "ID copied" : "Copy ID"}
                    </button>
                    <button
                      type="button"
                      onClick={() => void shareCertificate(certificate.certificateId)}
                      aria-label={`Share ${language?.name ?? certificate.language} certificate`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/70 bg-white px-2.5 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      Share
                    </button>
                    <Link
                      href={`/certificates/verify/${certificate.certificateId}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/70 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                    >
                      Verify
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </li>
              );
                })}
              </ul>
            ) : (
              <p className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-600">
                No certificates match your search and filters.
              </p>
            )}
          </>
        ) : isLoading ? (
          <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
            Loading certificates...
          </p>
        ) : !error ? (
          <div className="mt-5 rounded-2xl bg-slate-50 p-5 text-center">
            <p className="text-sm font-semibold text-slate-800">
              Your certificates will show up here
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Complete an assessment and issue your first certificate.
            </p>
          </div>
        ) : null}
      </section>
    </div>
  );
}

// claymorphism: applied to src\components\CertificateCenter.tsx
