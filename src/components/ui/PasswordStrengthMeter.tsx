"use client";

import { passwordStrength } from "@/lib/password-strength";

export default function PasswordStrengthMeter({ password }: { password: string }) {
  const { score, strength } = passwordStrength(password);
  const percent = (score / 5) * 100;

  const colors = {
    weak: "bg-rose-500",
    fair: "bg-amber-500",
    good: "bg-blue-500",
    strong: "bg-emerald-500",
  } as const;

  return (
    <div className="space-y-1">
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all ${colors[strength]}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs font-semibold capitalize text-slate-600">
        {strength} password
      </p>
    </div>
  );
}

// claymorphism: applied to src\components\ui\PasswordStrengthMeter.tsx
