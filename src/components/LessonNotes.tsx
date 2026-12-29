"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CalendarPlus, Clock, Copy, Download, Eye, EyeOff, FileText, Trash2, Upload } from "lucide-react";

const NOTE_LIMIT = 5000;

function renderInlineMarkdown(text: string): ReactNode[] {
  const pattern =
    /(\*\*[^*\n]+\*\*|`[^`\n]+`|\*[^*\n]+\*|\[[^\]]+\]\((https?:\/\/[^)\s]+)\))/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={`bold-${key++}`} className="font-bold text-slate-900">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={`code-${key++}`}
          className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.85em] text-emerald-800"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(<em key={`italic-${key++}`}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("[")) {
      const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(token);
      if (link) {
        nodes.push(
          <a
            key={`link-${key++}`}
            href={link[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
          >
            {link[1]}
          </a>,
        );
      } else {
        nodes.push(token);
      }
    } else {
      nodes.push(token);
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function renderMarkdownPreview(markdown: string): ReactNode[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let key = 0;

  const flushList = () => {
    if (!listType || listItems.length === 0) {
      listItems = [];
      listType = null;
      return;
    }
    const items = listItems.map((item, itemIndex) => (
      <li key={itemIndex}>{renderInlineMarkdown(item)}</li>
    ));
    blocks.push(
      listType === "ul" ? (
        <ul key={`list-${key++}`} className="list-disc space-y-1 pl-5">
          {items}
        </ul>
      ) : (
        <ol key={`list-${key++}`} className="list-decimal space-y-1 pl-5">
          {items}
        </ol>
      ),
    );
    listItems = [];
    listType = null;
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      continue;
    }
    const heading = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (heading) {
      flushList();
      const headingLevel = heading[1].length;
      const headingContent = renderInlineMarkdown(heading[2]);
      if (headingLevel === 1) {
        blocks.push(
          <h3
            key={`heading-${key++}`}
            className="mt-3 text-base font-black text-slate-900 first:mt-0"
          >
            {headingContent}
          </h3>,
        );
      } else if (headingLevel === 2) {
        blocks.push(
          <h4
            key={`heading-${key++}`}
            className="mt-3 text-sm font-black text-slate-900 first:mt-0"
          >
            {headingContent}
          </h4>,
        );
      } else {
        blocks.push(
          <h5
            key={`heading-${key++}`}
            className="mt-3 text-xs font-black uppercase tracking-wide text-slate-700 first:mt-0"
          >
            {headingContent}
          </h5>,
        );
      }
      continue;
    }
    const unordered = /^[-*+]\s+(.+)$/.exec(trimmed);
    if (unordered) {
      if (listType && listType !== "ul") {
        flushList();
      }
      listType = "ul";
      listItems.push(unordered[1]);
      continue;
    }
    const ordered = /^\d+[.)]\s+(.+)$/.exec(trimmed);
    if (ordered) {
      if (listType && listType !== "ol") {
        flushList();
      }
      listType = "ol";
      listItems.push(ordered[1]);
      continue;
    }
    flushList();
    const quote = /^>\s?(.*)$/.exec(trimmed);
    if (quote) {
      blocks.push(
        <blockquote
          key={`quote-${key++}`}
          className="border-l-4 border-emerald-300 pl-3 text-sm italic leading-6 text-slate-600"
        >
          {renderInlineMarkdown(quote[1])}
        </blockquote>,
      );
      continue;
    }
    blocks.push(
      <p
        key={`paragraph-${key++}`}
        className="text-sm leading-6 text-slate-700"
      >
        {renderInlineMarkdown(trimmed)}
      </p>,
    );
  }

  flushList();
  return blocks;
}

export default function LessonNotes({ storageKey }: { storageKey: string }) {
  const [note, setNote] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [canSave, setCanSave] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Loading your notes...");
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nearLimit = note.length >= NOTE_LIMIT * 0.9;
  const wordCount = note.trim() ? note.trim().split(/\s+/).length : 0;

  useEffect(() => {
    try {
      setNote(localStorage.getItem(storageKey) ?? "");
      setCanSave(true);
      setSaveStatus("Notes are saved in this browser.");
    } catch (error) {
      console.error("Could not load lesson notes.", error);
      setSaveStatus("Notes could not be loaded from this browser.");
    } finally {
      setHasLoaded(true);
    }
  }, [storageKey]);

  function insertDate() {
    if (!hasLoaded || !canSave) {
      return;
    }
    const dateLabel = new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
    const separator = note && !note.endsWith("\n") ? "\n" : "";
    setNote(note + separator + dateLabel + ": ");
    setSaveStatus("Date inserted. Add your note after it.");
  }

  function insertTimestamp() {
    if (!hasLoaded || !canSave) {
      return;
    }
    const timestamp = new Date().toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    const separator = note && !note.endsWith("\n") ? "\n" : "";
    setNote(note + separator + timestamp + ": ");
    setSaveStatus("Date and time inserted. Add your note after it.");
  }

  function downloadNotesMarkdown() {
    if (!note.trim()) {
      return;
    }
    const lessonName = storageKey
      .split(".")
      .pop()
      ?.replace(/[^a-z0-9-]+/gi, "-");
    const title = (lessonName || "lesson").replace(/-/g, " ");
    const markdown = "# Lesson notes: " + title + "\n\n" + note + "\n";
    const blob = new Blob([markdown], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = (lessonName || "lesson") + "-notes.md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setSaveStatus("Markdown notes downloaded.");
  }

  function downloadNotes() {
    if (!note.trim()) {
      return;
    }

    const lessonName = storageKey
      .split(".")
      .pop()
      ?.replace(/[^a-z0-9-]+/gi, "-");
    const blob = new Blob([note], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${lessonName || "lesson"}-notes.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setSaveStatus("Notes downloaded.");
  }

  async function copyNotes() {
    if (!note.trim()) {
      return;
    }
    try {
      await navigator.clipboard.writeText(note);
      setSaveStatus("Notes copied to your clipboard.");
    } catch {
      setSaveStatus("Notes could not be copied from this browser.");
    }
  }

  async function copyNotesMarkdown() {
    if (!note.trim()) {
      return;
    }
    const lessonName = storageKey
      .split(".")
      .pop()
      ?.replace(/[^a-z0-9-]+/gi, "-");
    const title = (lessonName || "lesson").replace(/-/g, " ");
    const markdown = "# Lesson notes: " + title + "\n\n" + note + "\n";
    try {
      await navigator.clipboard.writeText(markdown);
      setSaveStatus("Markdown notes copied to your clipboard.");
    } catch {
      setSaveStatus("Markdown notes could not be copied from this browser.");
    }
  }

  async function importNotesFromFile(file: File) {
    if (!hasLoaded || !canSave) {
      return;
    }
    if (file.size > 512_000) {
      setSaveStatus("That notes file is too large to import.");
      return;
    }
    try {
      const importedText = (await file.text()).replace(/^\uFEFF/, "");
      if (!importedText.trim()) {
        setSaveStatus("The selected file is empty.");
        return;
      }
      if (
        note.trim() &&
        !window.confirm(
          "Replace the current notes for this lesson with the selected file?",
        )
      ) {
        setSaveStatus("Notes import cancelled.");
        return;
      }
      const truncated = importedText.length > NOTE_LIMIT;
      setNote(truncated ? importedText.slice(0, NOTE_LIMIT) : importedText);
      setSaveStatus(
        truncated
          ? `Notes imported and trimmed to ${NOTE_LIMIT} characters.`
          : "Notes imported from file.",
      );
    } catch (error) {
      console.error("Could not import lesson notes.", error);
      setSaveStatus("The selected notes file could not be read.");
    }
  }

  function clearNotes() {
    if (
      !note.trim() ||
      !window.confirm("Clear the notes saved for this lesson?")
    ) {
      return;
    }

    setNote("");
    setSaveStatus("Notes cleared.");
  }

  useEffect(() => {
    if (!hasLoaded || !canSave) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      try {
        localStorage.setItem(storageKey, note);
        setSaveStatus("All changes saved.");
      } catch (error) {
        console.error("Could not save lesson notes.", error);
        setSaveStatus("Notes could not be saved. Check your browser storage.");
      }
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [canSave, hasLoaded, note, storageKey]);

  return (
    <section
      aria-labelledby="lesson-notes-heading"
      className="mt-6 rounded-3xl border border-white/70 bg-white/60 p-4 shadow-[0_18px_44px_-30px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5 backdrop-blur"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="lesson-notes-heading" className="font-bold text-slate-900">
          My lesson notes
        </h2>
        <p aria-live="polite" className="text-xs text-slate-500">
          {saveStatus}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={insertDate}
          disabled={!hasLoaded || !canSave}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CalendarPlus aria-hidden="true" className="h-3.5 w-3.5" />
          Insert date
        </button>
        <button
          type="button"
          onClick={insertTimestamp}
          disabled={!hasLoaded || !canSave}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Clock aria-hidden="true" className="h-3.5 w-3.5" />
          Insert date & time
        </button>
        <button
          type="button"
          onClick={() => setShowPreview((current) => !current)}
          disabled={!hasLoaded}
          aria-pressed={showPreview}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {showPreview ? (
            <EyeOff aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <Eye aria-hidden="true" className="h-3.5 w-3.5" />
          )}
          {showPreview ? "Hide preview" : "Preview Markdown"}
        </button>
        <button
          type="button"
          onClick={downloadNotes}
          disabled={!hasLoaded || !note.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download aria-hidden="true" className="h-3.5 w-3.5" />
          Download notes
        </button>
        <button
          type="button"
          onClick={downloadNotesMarkdown}
          disabled={!hasLoaded || !note.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FileText aria-hidden="true" className="h-3.5 w-3.5" />
          Download Markdown
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={!hasLoaded || !canSave}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Upload aria-hidden="true" className="h-3.5 w-3.5" />
          Import notes
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt,.md,text/plain,text/markdown"
          tabIndex={-1}
          aria-label="Import lesson notes from a file"
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (file) {
              void importNotesFromFile(file);
            }
          }}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => void copyNotesMarkdown()}
          disabled={!hasLoaded || !note.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          Copy Markdown
        </button>
        <button
          type="button"
          onClick={() => void copyNotes()}
          disabled={!hasLoaded || !note.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          Copy notes
        </button>
        <button
          type="button"
          onClick={clearNotes}
          disabled={!hasLoaded || !note.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3 py-1.5 text-xs font-bold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
          Clear notes
        </button>
      </div>
      <label className="sr-only" htmlFor="lesson-notes">
        Notes for this lesson
      </label>
      <textarea
        id="lesson-notes"
        value={note}
        onChange={(event) => {
          setNote(event.target.value);
          setSaveStatus("Saving changes...");
        }}
        maxLength={NOTE_LIMIT}
        rows={4}
        placeholder="Write down key ideas or questions to revisit..."
        disabled={!hasLoaded || !canSave}
        className="mt-3 w-full resize-y rounded-3xl border border-white/70 bg-white/85 ring-1 ring-slate-900/5 shadow-[0_18px_44px_-28px_rgba(15,23,42,0.4)] backdrop-blur/80 p-3 text-sm leading-6 text-slate-800 shadow-inner placeholder:text-slate-400 backdrop-blur focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-100"
      />
      <p
        className={`mt-1 text-right text-xs ${
          nearLimit ? "font-semibold text-amber-700" : "text-slate-500"
        }`}
      >
        {wordCount} word{wordCount === 1 ? "" : "s"} - {note.length}/{NOTE_LIMIT}
        {nearLimit ? " - approaching the limit" : ""}
      </p>
      {showPreview ? (
        <div className="mt-3 rounded-3xl border border-emerald-100 bg-white/85 p-4 shadow-inner">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-700">
              Markdown preview
            </p>
            <p className="text-[10px] text-slate-400">
              Supports headings, lists, bold, italic, code, and links
            </p>
          </div>
          {note.trim() ? (
            <div
              aria-label="Rendered Markdown preview"
              className="mt-2 space-y-2"
            >
              {renderMarkdownPreview(note)}
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-500">
              Write a note above to preview it here.
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}

// claymorphism: applied to src\components\LessonNotes.tsx
