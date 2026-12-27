"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Clock, Copy, Download, FileText, Trash2, Upload } from "lucide-react";

const NOTE_LIMIT = 5000;

export default function LessonNotes({ storageKey }: { storageKey: string }) {
  const [note, setNote] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [canSave, setCanSave] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Loading your notes...");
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
    </section>
  );
}

// claymorphism: applied to src\components\LessonNotes.tsx
