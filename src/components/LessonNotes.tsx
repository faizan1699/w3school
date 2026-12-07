"use client";

import { useEffect, useState } from "react";

const NOTE_LIMIT = 5000;

export default function LessonNotes({ storageKey }: { storageKey: string }) {
  const [note, setNote] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [canSave, setCanSave] = useState(false);
  const [saveStatus, setSaveStatus] = useState("Loading your notes...");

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
      <p className="mt-1 text-right text-xs text-slate-500">
        {note.length}/{NOTE_LIMIT}
      </p>
    </section>
  );
}

// claymorphism: applied to src\components\LessonNotes.tsx
