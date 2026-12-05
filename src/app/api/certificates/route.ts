import { getMongoDatabase, mongoErrorResponse } from "@/lib/mongodb";
import { isLearnerId } from "@/lib/learner-id";
import type {
  CertificateDocument,
  QuizAttemptDocument,
} from "@/types/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  );
}

function serializeCertificate(
  certificate: CertificateDocument,
) {
  return {
    certificateId: certificate._id,
    attemptId: certificate.attemptId,
    learnerName: certificate.learnerName,
    language: certificate.language,
    score: certificate.score,
    issuedAt: certificate.issuedAt.toISOString(),
  };
}

export async function GET(request: Request) {
  const learnerId = new URL(request.url).searchParams.get("learnerId");
  if (!isLearnerId(learnerId)) {
    return Response.json({ error: "A valid learning identity is required." }, { status: 400 });
  }

  try {
    const database = await getMongoDatabase();
    const certificates = await database
      .collection<CertificateDocument>("certificates")
      .find({ learnerId })
      .sort({ issuedAt: -1 })
      .limit(100)
      .toArray();

    return Response.json(
      { certificates: certificates.map(serializeCertificate) },
      { headers: { "Cache-Control": "private, max-age=60, stale-while-revalidate=300" } },
    );
  } catch (error) {
    return mongoErrorResponse(error);
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    const body = await request.text();
    if (body.length > 8192) {
      return Response.json({ error: "The certificate request is too large." }, { status: 413 });
    }
    payload = JSON.parse(body);
  } catch {
    return Response.json({ error: "Submit a valid certificate request." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ error: "Submit a valid certificate request." }, { status: 400 });
  }

  const { learnerId, attemptId, learnerName } = payload;
  if (
    !isLearnerId(learnerId) ||
    !isLearnerId(attemptId) ||
    typeof learnerName !== "string" ||
    learnerName.trim().length < 2 ||
    learnerName.trim().length > 100
  ) {
    return Response.json(
      { error: "Provide a valid learning identity, quiz attempt, and name (2-100 characters)." },
      { status: 400 },
    );
  }

  try {
    const database = await getMongoDatabase();
    const attempts = database.collection<QuizAttemptDocument>("quizAttempts");
    const certificates = database.collection<CertificateDocument>("certificates");
    await certificates.createIndex({ attemptId: 1 }, { unique: true });

    const existing = await certificates.findOne({ attemptId });
    if (existing) {
      if (existing.learnerId !== learnerId) {
        return Response.json(
          { error: "This quiz attempt is already linked to a different learning identity." },
          { status: 409 },
        );
      }
      return Response.json(serializeCertificate(existing));
    }

    const attempt = await attempts.findOne({ _id: attemptId, learnerId });
    if (!attempt?.passed) {
      return Response.json(
        { error: "A passed quiz attempt is required to earn a certificate." },
        { status: 403 },
      );
    }

    const certificate: CertificateDocument = {
      _id: crypto.randomUUID(),
      learnerId,
      attemptId,
      learnerName: learnerName.trim(),
      language: attempt.language,
      score: attempt.score,
      issuedAt: new Date(),
    };

    try {
      await certificates.insertOne(certificate);
      return Response.json(serializeCertificate(certificate), { status: 201 });
    } catch (error) {
      if (!isDuplicateKeyError(error)) {
        throw error;
      }

      const concurrentCertificate = await certificates.findOne({ attemptId });
      if (!concurrentCertificate || concurrentCertificate.learnerId !== learnerId) {
        return Response.json(
          { error: "A certificate could not be issued for this quiz attempt." },
          { status: 409 },
        );
      }
      return Response.json(serializeCertificate(concurrentCertificate));
    }
  } catch (error) {
    return mongoErrorResponse(error);
  }
}

// claymorphism: applied to src\app\api\certificates\route.ts
