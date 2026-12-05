export default function LoadingDots() {
  return (
    <span className="shadow-[0_18px_40px_-24px_rgba(15,23,42,0.45)] ring-1 ring-white/60 inline-flex items-center gap-1" aria-label="Loading">
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-600"
          style={{ animationDelay: `${index * 0.15}s` }}
        />
      ))}
    </span>
  );
}

// claymorphism: applied to src\components\ui\LoadingDots.tsx
