"use client";

import { useState } from "react";
import Tag from "@/components/ui/Tag";

export default function TagInput({
  value,
  onChange,
  placeholder = "Add tag…",
}: {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");

  const addTag = () => {
    const trimmed = draft.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setDraft("");
  };

  return (
    <div className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 flex flex-wrap items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2">
      {value.map((tag) => (
        <Tag
          key={tag}
          label={tag}
          onRemove={(removed) =>
            onChange(value.filter((item) => item !== removed))
          }
        />
      ))}
      <input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            addTag();
          }
        }}
        placeholder={placeholder}
        className="min-w-[6rem] flex-1 border-none bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
      />
    </div>
  );
}

// claymorphism: applied to src\components\ui\TagInput.tsx
