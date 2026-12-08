import {
  Brain,
  MessageCircle,
  Repeat2,
  Rocket,
  Users,
  Wrench,
} from "lucide-react";
import type { LearningMethodDto } from "@/dto/student.dto";

const icons = [Brain, Rocket, Repeat2, MessageCircle, Users, Wrench];

interface LearningMethodsGridProps {
  methods: LearningMethodDto[];
}

export default function LearningMethodsGrid({
  methods,
}: LearningMethodsGridProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {methods.map((method, index) => {
        const Icon = icons[index % icons.length];
        return (
          <article
            key={method.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-bold text-slate-900">
                {method.title}
              </h3>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              {method.description}
            </p>
            <ol className="mt-4 space-y-2">
              {method.steps.map((step, stepIndex) => (
                <li
                  key={step}
                  className="flex gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-600">
                    {stepIndex + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </article>
        );
      })}
    </div>
  );
}
