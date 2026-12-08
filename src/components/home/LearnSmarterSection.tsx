import Link from "next/link";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import LearningMethodsGrid from "@/components/student/LearningMethodsGrid";
import { COURSE_LINKS, LEARNING_METHODS } from "@/data/student-resources";
import type { LearningMethodDto } from "@/dto/student.dto";

const methods: LearningMethodDto[] = LEARNING_METHODS.slice(0, 3);
const freeCourses = COURSE_LINKS.filter((course) => course.free).length;

export default function LearnSmarterSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 sm:p-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              <Sparkles className="h-4 w-4" />
              Learn smarter
            </p>
            <h2 className="mt-2 max-w-2xl text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Study methods that make practice stick
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Use active recall, small projects, and spaced review. The student
              hub also collects {freeCourses}+ free courses and advanced topics
              for every learning path.
            </p>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 self-start rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700 lg:self-auto"
          >
            <GraduationCap className="h-4 w-4" />
            Open student hub
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8">
          <LearningMethodsGrid methods={methods} />
        </div>
      </div>
    </section>
  );
}
