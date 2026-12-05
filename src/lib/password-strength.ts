export type PasswordStrength = "weak" | "fair" | "good" | "strong";

export function passwordStrength(password: string): {
  score: number;
  strength: PasswordStrength;
} {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  const strength: PasswordStrength =
    score <= 1 ? "weak" : score === 2 ? "fair" : score === 3 ? "good" : "strong";

  return { score, strength };
}

// claymorphism: applied to src\lib\password-strength.ts
