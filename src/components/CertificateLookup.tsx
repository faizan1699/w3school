"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ClipboardPaste, Search, ShieldCheck } from "lucide-react";

export default function CertificateLookup() {
  const router = useRouter();
  const [certificateId, setCertificateId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  async function pasteCertificateId() {
    setStatus(null);
    if (!navigator.clipboard?.readText) {
      setStatus(
        "Clipboard paste is not supported in this browser. Paste the ID manually.",
      );
      return;
    }
    try {
      const text = (await navigator.clipboard.readText()).trim();
      if (!text) {
        setStatus("Your clipboard is empty. Copy a certificate ID and try again.");
        return;
      }
      setCertificateId(text);
      setError(null);
      setStatus(
        "Certificate ID pasted. Choose Verify to open its verification page.",
      );
    } catch {
      setStatus(
        "Clipboard access was blocked. Paste the ID into the field manually.",
      );
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = certificateId.trim();

    if (!value) {
      setError("Enter a certificate ID to verify a credential.");
      return;
    }
    if (!/^[a-zA-Z0-9_-]{4,120}$/.test(value)) {
      setError(
        "Use the certificate ID shown on the credential, without spaces or symbols.",
      );
      return;
    }

    setError(null);
    router.push(`/certificates/verify/${encodeURIComponent(value)}`);
  }

  return (
    <div className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] ring-1 ring-slate-900/5 backdrop-blur sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          <ShieldCheck aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h2 className="font-bold text-slate-900">Verify a certificate</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Paste a certificate ID to open its public verification page.
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="certificate-lookup-id" className="sr-only">
          Certificate ID
        </label>
        <input
          id="certificate-lookup-id"
          value={certificateId}
          onChange={(event) => {
            setCertificateId(event.target.value);
            setError(null);
            setStatus(null);
          }}
          placeholder="e.g. cert_abc123"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "certificate-lookup-error" : undefined}
          className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
        <button
          type="button"
          onClick={() => void pasteCertificateId()}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
        >
          <ClipboardPaste aria-hidden="true" className="h-4 w-4" />
          Paste
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
        >
          <Search aria-hidden="true" className="h-4 w-4" />
          Verify
        </button>
      </form>
      {error ? (
        <p
          id="certificate-lookup-error"
          role="alert"
          className="mt-2 text-xs font-semibold text-red-700"
        >
          {error}
        </p>
      ) : null}
      {status ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-2 text-xs font-semibold text-slate-600"
        >
          {status}
        </p>
      ) : null}
    </div>
  );
}
