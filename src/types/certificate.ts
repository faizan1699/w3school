export interface CertificateSummary {
  certificateId: string;
  attemptId: string;
  learnerName: string;
  language: string;
  score: number;
  issuedAt: string;
}

export interface PublicCertificate {
  certificateId: string;
  learnerName: string;
  language: string;
  score: number;
  issuedAt: string;
  valid: true;
}
