"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "w3school.install-prompt-dismissed";

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      setDismissed(window.localStorage.getItem(DISMISS_KEY) === "1");
    } catch (error) {
      // Storage can be unavailable in private browsing.
    }

    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handlePrompt);
    return () => window.removeEventListener("beforeinstallprompt", handlePrompt);
  }, []);

  if (!deferredPrompt || dismissed) {
    return null;
  }

  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch (error) {
      // Ignore storage failures.
    }
  };

  const install = async () => {
    if (!deferredPrompt) {
      return;
    }

    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setDeferredPrompt(null);
      try {
        window.localStorage.setItem(DISMISS_KEY, "1");
      } catch (error) {
        // Ignore storage failures.
      }
    }
  };

  return (
    <div className="fixed bottom-6 left-4 z-40 w-[min(20rem,calc(100vw-2rem))] rounded-3xl border border-white/70 bg-white/90 p-4 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.45)] backdrop-blur sm:left-6">
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss install prompt"
        className="absolute right-3 top-3 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
      <div className="flex items-start gap-3 pr-6">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25">
          <Download aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-bold text-slate-900">Install W3Clone</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Keep lessons and progress one tap away, even without internet.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => void install()}
        className="mt-3 w-full rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:from-emerald-500 hover:to-teal-400"
      >
        Install app
      </button>
    </div>
  );
}
