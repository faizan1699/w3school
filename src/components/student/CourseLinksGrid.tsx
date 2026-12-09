import { ExternalLink, GraduationCap, BadgeCheck } from "lucide-react";
import type { CourseLinkDto } from "@/dto/student.dto";

interface CourseLinksGridProps {
  courses: CourseLinkDto[];
}

export default function CourseLinksGrid({ courses }: CourseLinksGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {courses.map((course) => (
        <a
          key={course.url}
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5" />
              {course.free ? "Free" : "Paid"}
            </span>
          </div>
          <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
            {course.title}
          </h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
            {course.provider} · {course.level}
          </p>
          <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
            {course.description}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
            Open course
            <ExternalLink className="h-4 w-4" />
          </span>
        </a>
      ))}
    </div>
  );
}
