import CodeExampleCard from "./CodeExampleCard";
import ContentCard from "./ContentCard";
import ExerciseCard from "./ExerciseCard";
import InstructionList from "./InstructionList";
import LanguageBadge from "./LanguageBadge";
import NoteCard from "./NoteCard";
import type { LessonTemplateSection } from "./types";

export default function LessonSectionCard({
  section,
}: {
  section: LessonTemplateSection;
}) {
  return (
    <section id={section.id} className="scroll-mt-28 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200/70 pb-3">
        <h2 className="text-2xl font-black tracking-tight text-slate-900">
          {section.heading}
        </h2>
        <LanguageBadge language={section.language} />
      </div>

      {section.code ? (
        <CodeExampleCard
          language={section.language}
          code={section.code}
          instructions={section.instructions}
          title={section.title ?? "Try it yourself"}
          description={section.description}
          output={section.output}
        />
      ) : (
        <ContentCard>
          <InstructionList instructions={section.instructions} />
        </ContentCard>
      )}

      {section.notes && section.notes.length > 0 ? (
        <NoteCard notes={section.notes} />
      ) : null}

      {section.exercise ? (
        <ExerciseCard
          question={section.exercise.question}
          codeSnippet={section.exercise.codeSnippet}
          correctAnswer={section.exercise.correctAnswer}
          hint={section.exercise.hint}
        />
      ) : null}
    </section>
  );
}
