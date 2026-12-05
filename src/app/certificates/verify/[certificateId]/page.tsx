import CertificateVerification from "@/components/CertificateVerification";

interface VerificationPageProps {
  params: Promise<{ certificateId: string }>;
}

export default async function CertificateVerificationPage({
  params,
}: VerificationPageProps) {
  const { certificateId } = await params;

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/50 px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <CertificateVerification certificateId={certificateId} />
      </div>
    </main>
  );
}

// claymorphism: applied to src/app/certificates/verify/[certificateId]/page.tsx
