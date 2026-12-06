import { Lightbulb } from "lucide-react";
import ContentCard from "./ContentCard";

export default function NoteCard({
  notes,
  title = "Good to know",
}: {
  notes: string[];
  title?: string;
}) {
  if (notes.length === 0) {
    return null;
  }

  return (
    <ContentCard variant="note" className="space-y-2">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
        <Lightbulb aria-hidden="true" className="h-4 w-4" />
        <span>{title}</span>
      </div>
      {notes.map((note, index) => (
        <p key={`${index}-${note}`} className="text-sm leading-6 text-amber-950">
          {note}
        </p>
      ))}
    </ContentCard>
  );
}
