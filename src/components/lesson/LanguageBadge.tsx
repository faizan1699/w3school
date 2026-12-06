import { Code2 } from "lucide-react";

export default function LanguageBadge({
  language,
  tone = "light",
}: {
  language: string;
  tone?: "light" | "dark";
}) {
  const toneClasses =
    tone === "dark"
      ? "border-white/15 bg-white/10 text-emerald-300"
      : "border-emerald-200/80 bg-emerald-50/80 text-emerald-800";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur ${toneClasses}`}
    >
      <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
      {language}
    </span>
  );
}
