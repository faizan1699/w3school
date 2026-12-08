import type { CodeRunResultDto } from "@/dto/code.dto";
import { CheckCircle2, Clock, ShieldCheck, XCircle } from "lucide-react";
import type { ReactNode } from "react";

const STATUS_META: Record<
  CodeRunResultDto["status"],
  { label: string; className: string; icon: ReactNode }
> = {
  success: {
    label: "Executed",
    className: "border-emerald-300 bg-emerald-50 text-emerald-700",
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
  },
  static: {
    label: "Check passed",
    className: "border-sky-300 bg-sky-50 text-sky-700",
    icon: <ShieldCheck className="h-3.5 w-3.5" />,
  },
  error: {
    label: "Error",
    className: "border-rose-300 bg-rose-50 text-rose-700",
    icon: <XCircle className="h-3.5 w-3.5" />,
  },
  timeout: {
    label: "Timed out",
    className: "border-amber-300 bg-amber-50 text-amber-700",
    icon: <Clock className="h-3.5 w-3.5" />,
  },
};

export default function CodeStatusBadge({
  result,
}: {
  result: CodeRunResultDto;
}) {
  const meta = STATUS_META[result.status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold ${meta.className}`}
    >
      {meta.icon}
      {meta.label}
      {result.executed && result.durationMs > 0
        ? ` · ${result.durationMs}ms`
        : ""}
    </span>
  );
}
