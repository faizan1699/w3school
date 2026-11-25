"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface LessonKeyboardNavProps {
  prevHref: string | null;
  nextHref: string | null;
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export default function LessonKeyboardNav({
  prevHref,
  nextHref,
}: LessonKeyboardNavProps) {
  const router = useRouter();

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) {
        return;
      }
      if (isTypingTarget(event.target)) {
        return;
      }

      if (event.key === "ArrowLeft" && prevHref) {
        event.preventDefault();
        router.push(prevHref);
      } else if (event.key === "ArrowRight" && nextHref) {
        event.preventDefault();
        router.push(nextHref);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextHref, prevHref, router]);

  return (
    <p className="sr-only">
      Use the left and right arrow keys to move between lessons.
    </p>
  );
}

// claymorphism: applied to src\components\LessonKeyboardNav.tsx
