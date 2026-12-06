import dynamic from "next/dynamic";
import ContentCard from "./ContentCard";
import InstructionList from "./InstructionList";
import LanguageBadge from "./LanguageBadge";

const CodePlayground = dynamic(() => import("@/components/CodePlayground"), {
  loading: () => (
    <div className="h-40 animate-pulse rounded-2xl bg-slate-200/60" />
  ),
});

export default function CodeExampleCard({
  language,
  code,
  instructions,
  title = "Try it yourself",
  description,
  output,
}: {
  language: string;
  code: string;
  instructions: string[];
  title?: string;
  description?: string;
  output?: string;
}) {
  return (
    <ContentCard className="space-y-4">
      <div>
        <LanguageBadge language={language} />
        <h3 className="mt-2 text-lg font-bold text-slate-900">{title}</h3>
        {description ? (
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {description}
          </p>
        ) : null}
      </div>
      <InstructionList instructions={instructions} />
      <CodePlayground
        title={title}
        initialCode={code}
        expectedOutput={output}
        language={language}
      />
    </ContentCard>
  );
}
