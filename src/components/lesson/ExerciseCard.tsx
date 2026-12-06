import { Dumbbell } from "lucide-react";
import ContentCard from "./ContentCard";
import QuizExercise from "@/components/QuizExercise";

export default function ExerciseCard({
  question,
  codeSnippet,
  correctAnswer,
  hint,
}: {
  question: string;
  codeSnippet: string;
  correctAnswer: string;
  hint?: string;
}) {
  return (
    <ContentCard variant="exercise" className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800">
        <Dumbbell aria-hidden="true" className="h-4 w-4" />
        <span>Practice</span>
      </div>
      <QuizExercise
        question={question}
        codeSnippet={codeSnippet}
        correctAnswer={correctAnswer}
        hint={hint}
      />
    </ContentCard>
  );
}
