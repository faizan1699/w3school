import { useState } from "react";

export default function Avatar({
  src,
  alt,
  initials,
  size = "md",
}: {
  src?: string;
  alt: string;
  initials?: string;
  size?: "sm" | "md" | "lg";
}) {
  const [failed, setFailed] = useState(false);
  const sizes = { sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", lg: "h-12 w-12 text-base" } as const;

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={`${sizes[size]} rounded-full object-cover`}
      />
    );
  }

  return (
    <span
      aria-label={alt}
      className={`inline-flex ${sizes[size]} items-center justify-center rounded-full bg-emerald-600 font-bold text-white`}
    >
      {initials ?? alt.slice(0, 2).toUpperCase()}
    </span>
  );
}

// claymorphism: applied to src\components\ui\Avatar.tsx
