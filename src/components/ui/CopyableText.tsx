"use client";

import CopyButton from "@/components/ui/CopyButton";

export default function CopyableText({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
      <code className="flex-1 truncate font-mono text-xs text-slate-700">
        {text}
      </code>
      <CopyButton text={text} />
    </div>
  );
}

// claymorphism: applied to src\components\ui\CopyableText.tsx
