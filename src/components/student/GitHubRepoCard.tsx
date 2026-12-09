import { CircleDot, ExternalLink, GitFork, Star } from "lucide-react";
import GitHubIcon from "@/components/icons/GitHubIcon";
import { AUTHOR } from "@/data/author";
import type { GitHubRepoStatsDto } from "@/dto/student.dto";

interface GitHubRepoCardProps {
  repo: GitHubRepoStatsDto | null;
}

export default function GitHubRepoCard({ repo }: GitHubRepoCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
            <GitHubIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
              Open source
            </p>
            <h3 className="text-lg font-bold">faizan1699/w3school</h3>
          </div>
        </div>
        <a
          href={repo?.url || AUTHOR.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
        >
          View repo
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-300">
        {repo?.description ||
          "Interactive tutorials, exercises, quizzes, and a real JavaScript playground."}
      </p>

      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl bg-white/5 p-3">
          <Star className="mx-auto h-4 w-4 text-amber-300" />
          <p className="mt-1 text-lg font-bold">{repo?.stars ?? "—"}</p>
          <p className="text-[11px] text-slate-400">Stars</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-3">
          <GitFork className="mx-auto h-4 w-4 text-sky-300" />
          <p className="mt-1 text-lg font-bold">{repo?.forks ?? "—"}</p>
          <p className="text-[11px] text-slate-400">Forks</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-3">
          <CircleDot className="mx-auto h-4 w-4 text-emerald-300" />
          <p className="mt-1 text-lg font-bold">{repo?.openIssues ?? "—"}</p>
          <p className="text-[11px] text-slate-400">Open issues</p>
        </div>
      </div>
    </div>
  );
}
