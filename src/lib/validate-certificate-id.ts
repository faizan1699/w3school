const CERTIFICATE_ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;

/** Validates the public certificate identifier format. */
export function validateCertificateId(value: string): boolean {
  return CERTIFICATE_ID_PATTERN.test(value.trim());
}

// claymorphism: applied to src\lib\validate-certificate-id.ts
