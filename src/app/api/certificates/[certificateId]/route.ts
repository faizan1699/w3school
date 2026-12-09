import { enforceRateLimit, jsonNoStore } from "@/lib/api-guard";
import { getMongoDatabase, mongoErrorResponse } from "@/lib/mongodb";
import { isLearnerId } from "@/lib/learner-id";
import type { CertificateDocument } from "@/types/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ certificateId: string }>;
}

export async function GET(
  request: Request,
  { params }: RouteContext,
) {
  const limited = enforceRateLimit(request, "certificate-verify", 60, 1);
  if (limited) {
    return limited;
  }

  const { certificateId } = await params;
  if (!isLearnerId(certificateId)) {
    return Response.json({ error: "Certificate not found." }, { status: 404 });
  }

  try {
    const database = await getMongoDatabase();
    const certificate = await database
      .collection<CertificateDocument>("certificates")
      .findOne({ _id: certificateId });

    if (!certificate) {
      return Response.json({ error: "Certificate not found." }, { status: 404 });
    }

    return jsonNoStore({
      certificateId: certificate._id,
      learnerName: certificate.learnerName,
      language: certificate.language,
      score: certificate.score,
      issuedAt: certificate.issuedAt.toISOString(),
      valid: true,
    });
  } catch (error) {
    return mongoErrorResponse(error);
  }
}

// claymorphism: applied to src\app\api\certificates\[certificateId]\route.ts
