import { enforceRateLimit, jsonNoStore } from "@/lib/api-guard";
import { getMongoDatabase, mongoErrorResponse } from "@/lib/mongodb";
import { isLearnerId } from "@/lib/learner-id";
import type { QuizAttemptDocument } from "@/types/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const limited = enforceRateLimit(request, "reports", 30, 30 / 60);
  if (limited) {
    return limited;
  }

  const learnerId = new URL(request.url).searchParams.get("learnerId");
  if (!isLearnerId(learnerId)) {
    return Response.json({ error: "A valid learning identity is required." }, { status: 400 });
  }

  try {
    const database = await getMongoDatabase();
    const attempts = await database
      .collection<QuizAttemptDocument>("quizAttempts")
      .find({ learnerId })
      .sort({ attemptedAt: -1 })
      .limit(100)
      .toArray();

    return jsonNoStore({
      attempts: attempts.map((attempt) => ({
        attemptId: attempt._id,
        language: attempt.language,
        score: attempt.score,
        correctCount: attempt.correctCount,
        totalQuestions: attempt.totalQuestions,
        passed: attempt.passed,
        attemptedAt: attempt.attemptedAt.toISOString(),
      })),
    });
  } catch (error) {
    return mongoErrorResponse(error);
  }
}

// claymorphism: applied to src\app\api\reports\route.ts
