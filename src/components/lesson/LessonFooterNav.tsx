import LessonNavigation from "./LessonNavigation";

export default function LessonFooterNav({
  prevHref,
  nextHref,
  prevTitle,
  nextTitle,
}: {
  prevHref: string | null;
  nextHref: string | null;
  prevTitle?: string;
  nextTitle?: string;
}) {
  return (
    <LessonNavigation
      prevHref={prevHref}
      nextHref={nextHref}
      prevTitle={prevTitle}
      nextTitle={nextTitle}
      position="bottom"
    />
  );
}
