import { Clock, ExternalLink, Rss, User } from "lucide-react";
import type { CommunityArticleDto } from "@/dto/student.dto";

interface CommunityArticlesProps {
  articles: CommunityArticleDto[];
}

export default function CommunityArticles({
  articles,
}: CommunityArticlesProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {articles.map((article) => (
        <a
          key={article.id}
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-700">
              <Rss className="h-3.5 w-3.5" />
              DEV Community
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTime} min
            </span>
          </div>
          <h3 className="mt-4 line-clamp-2 text-lg font-bold text-slate-900 group-hover:text-sky-700">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
            {article.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600"
              >
                #{tag}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-sky-700">
              Read
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
