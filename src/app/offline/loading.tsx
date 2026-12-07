import { CloudOff } from "lucide-react";

export default function OfflineLoading() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 py-16">
      <div className="rounded-[1.75rem] border border-white/70 bg-white/80 p-10 text-center shadow-[0_24px_60px_-34px_rgba(15,23,42,0.4)] backdrop-blur">
        <CloudOff
          aria-hidden="true"
          className="mx-auto h-10 w-10 animate-pulse text-amber-500"
        />
        <p className="mt-4 text-sm font-bold text-slate-700">
          Preparing your offline page...
        </p>
      </div>
    </main>
  );
}
