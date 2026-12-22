"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  CircleAlert,
  Copy,
  Download,
  Printer,
  Share2,
} from "lucide-react";
import { AVAILABLE_LANGUAGES } from "@/data/languages";
import { copyText } from "@/lib/clipboard";
import type { PublicCertificate } from "@/types/certificate";

type VerificationState =
  | { status: "loading" }
  | { status: "valid"; certificate: PublicCertificate }
  | { status: "invalid" }
  | { status: "error"; message: string };

function isPublicCertificate(value: unknown): value is PublicCertificate {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "certificateId" in value &&
    typeof value.certificateId === "string" &&
    "learnerName" in value &&
    typeof value.learnerName === "string" &&
    "language" in value &&
    typeof value.language === "string" &&
    "score" in value &&
    typeof value.score === "number" &&
    "issuedAt" in value &&
    typeof value.issuedAt === "string" &&
    "valid" in value &&
    value.valid === true
  );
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

export default function CertificateVerification({
  certificateId,
}: {
  certificateId: string;
}) {
  const [state, setState] = useState<VerificationState>({ status: "loading" });
  const [copied, setCopied] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [verificationUrl, setVerificationUrl] = useState("");

  useEffect(() => {
    setVerificationUrl(window.location.href);
  }, [certificateId]);

  useEffect(() => {
    let isCurrent = true;

    async function verifyCertificate() {
      try {
        const response = await fetch(
          `/api/certificates/${encodeURIComponent(certificateId)}`,
          { cache: "no-store" },
        );
        const payload: unknown = await response.json();

        if (response.status === 404) {
          if (isCurrent) {
            setState({ status: "invalid" });
          }
          return;
        }
        if (!response.ok) {
          throw new Error(
            readErrorMessage(payload) ??
              "The certificate verification service is unavailable.",
          );
        }

        if (!isPublicCertificate(payload)) {
          throw new Error("The verification service returned invalid data.");
        }
        if (isCurrent) {
          setState({ status: "valid", certificate: payload });
        }
      } catch (verificationError) {
        if (isCurrent) {
          setState({
            status: "error",
            message:
              verificationError instanceof Error
                ? verificationError.message
                : "The certificate could not be verified.",
          });
        }
      }
    }

    void verifyCertificate();
    return () => {
      isCurrent = false;
    };
  }, [certificateId]);

  async function copyVerificationLink() {
    const url = window.location.href;
    const didCopy = await copyText(url);
    setCopied(didCopy);
    setActionMessage(
      didCopy
        ? "Verification link copied to your clipboard."
        : "The link could not be copied. You can copy it from the address bar.",
    );
  }

  async function copyCertificateId(certificateId: string) {
    const didCopy = await copyText(certificateId);
    setCopiedId(didCopy);
    setActionMessage(
      didCopy
        ? "Certificate ID copied to your clipboard."
        : "The certificate ID could not be copied.",
    );
  }

  async function copyVerificationSummary(
    certificate: PublicCertificate,
    languageName: string,
  ) {
    const summary = [
      "Verified certificate",
      "Learner: " + certificate.learnerName,
      "Language: " + languageName,
      "Score: " + certificate.score + "%",
      "Issued: " + new Date(certificate.issuedAt).toLocaleDateString(),
      "Certificate ID: " + certificate.certificateId,
      "Verification URL: " + window.location.href,
    ].join("\n");
    const didCopy = await copyText(summary);
    setCopiedSummary(didCopy);
    setActionMessage(
      didCopy
        ? "Certificate summary copied to your clipboard."
        : "The certificate summary could not be copied.",
    );
  }

  function downloadVerificationProof(certificate: PublicCertificate) {
    const proof = {
      ...certificate,
      verificationUrl: window.location.href,
      downloadedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(proof, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `certificate-${certificate.certificateId}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setActionMessage("Verification proof downloaded.");
  }

  async function shareCertificate() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Verified certificate",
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

    await copyVerificationLink();
  }

  if (state.status === "loading") {
    return (
      <div className="rounded-3xl border border-white/70 bg-white/85 p-8 text-center shadow-[0_30px_80px_-40px_rgba(15,23,42,0.5)] ring-1 ring-slate-900/5 backdrop-blur">
        <p className="text-sm font-semibold text-slate-600">
          Checking certificate...
        </p>
      </div>
    );
  }

  if (state.status === "invalid") {
    return (
      <div
        role="status"
        className="rounded-3xl border border-red-200/80 bg-red-50/70 p-8 text-center shadow-[0_30px_80px_-40px_rgba(127,29,29,0.35)] ring-1 ring-red-900/5 backdrop-blur"
      >
        <CircleAlert className="mx-auto h-10 w-10 text-red-600" />
        <h1 className="mt-4 text-2xl font-black text-slate-900">
          Certificate not found
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
          This verification ID does not match an issued certificate.
        </p>
        <Link
          href="/certificates"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to certificates
        </Link>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div
        role="alert"
        className="rounded-3xl border border-amber-200 bg-white p-8 text-center shadow-[0_18px_40px_-28px_rgba(15,23,42,0.35)]"
      >
        <CircleAlert className="mx-auto h-10 w-10 text-amber-600" />
        <h1 className="mt-4 text-2xl font-black text-slate-900">
          Verification is unavailable
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
          {state.message}
        </p>
      </div>
    );
  }

  const { certificate } = state;
  const language = AVAILABLE_LANGUAGES.find(
    (item) => item.slug === certificate.language,
  );

  return (
    <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-xl shadow-emerald-950/5 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-800">
          <BadgeCheck className="h-4 w-4" />
          Verified certificate
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void copyVerificationLink()}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/70 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copied ? "Copied" : "Copy link"}
          </button>
          <button
            type="button"
            onClick={() => void copyCertificateId(certificate.certificateId)}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/70 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {copiedId ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copiedId ? "ID copied" : "Copy ID"}
          </button>
          <button
            type="button"
            onClick={() =>
              void copyVerificationSummary(
                certificate,
                language?.name ?? certificate.language,
              )
            }
            className="inline-flex items-center gap-2 rounded-2xl border border-white/70 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {copiedSummary ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            {copiedSummary ? "Summary copied" : "Copy summary"}
          </button>
          <button
            type="button"
            onClick={() => void shareCertificate()}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/70 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Share2 className="h-4 w-4" />
            Share
          </button>
          <button
            type="button"
            onClick={() => downloadVerificationProof(certificate)}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/70 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Download className="h-4 w-4" />
            Download proof
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            title="Print or save this certificate as a PDF"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/70 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>
      </div>
      {actionMessage && (
        <p
          role="status"
          aria-live="polite"
          className="mt-3 text-xs font-medium text-slate-600 print:hidden"
        >
          {actionMessage}
        </p>
      )}

      <div className="mt-8 border-y-2 border-emerald-100 py-10 text-center sm:py-14">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl">
          {language?.icon ?? "ðŸ…"}
        </div>
        <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-emerald-700">
          Certificate of completion
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">
          {certificate.learnerName}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
          has successfully completed the
        </p>
        <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl">
          {language?.name ?? certificate.language} Fundamentals Assessment
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
          <p>
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Assessment score
            </span>
            <span className="mt-1 block font-bold text-slate-900">
              {certificate.score}%
            </span>
          </p>
          <p>
            <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Issued
            </span>
            <span className="mt-1 block font-bold text-slate-900">
              {new Date(certificate.issuedAt).toLocaleDateString()}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Verification ID{" "}
          <span className="font-mono font-semibold text-slate-700">
            {certificate.certificateId}
          </span>
        </p>
        <p>Verified by this learning platform</p>
      </div>

      <div className="mt-5 hidden border-t border-slate-200 pt-3 text-xs leading-5 text-slate-600 print:block">
        <p>
          <span className="font-semibold">Verification URL:</span>{" "}
          <span className="break-all">{verificationUrl}</span>
        </p>
        <p>
          <span className="font-semibold">Certificate ID:</span>{" "}
          <span className="font-mono">{certificate.certificateId}</span>
        </p>
      </div>
    </div>
  );
}

// claymorphism: applied to src\components\CertificateVerification.tsx
