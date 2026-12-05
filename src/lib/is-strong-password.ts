import { passwordStrength } from "@/lib/password-strength";

export function isStrongPassword(password: string): boolean {
  return passwordStrength(password).strength === "strong";
}

// claymorphism: applied to src\lib\is-strong-password.ts
