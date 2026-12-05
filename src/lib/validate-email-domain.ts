/** Checks that an email belongs to one of the allowed domains. */
export function validateEmailDomain(email: string, allowedDomains: readonly string[]): boolean {
  const atIndex = email.lastIndexOf("@");
  if (atIndex < 0) {
    return false;
  }
  const domain = email.slice(atIndex + 1).toLowerCase();
  return allowedDomains.map((item) => item.toLowerCase()).includes(domain);
}

// claymorphism: applied to src\lib\validate-email-domain.ts
