import { enforceRateLimit, readJsonBody } from "@/lib/api-guard";
import { getMongoDatabase, mongoErrorResponse } from "@/lib/mongodb";
import { isLearnerId } from "@/lib/learner-id";
import { PASSING_SCORE, QUIZZES_BY_LANGUAGE } from "@/data/quizzes";
import type { QuizAttemptDocument } from "@/types/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  const limited = enforceRateLimit(request, "quiz-attempts", 10, 10 / 60);
  if (limited) {
    return limited;
  }

  const parsed = await readJsonBody(
    request,
    16_384,
    "The quiz submission is too large.",
  );
  if (!parsed.ok) {
    return parsed.response;
  }

  const payload = parsed.value;
  if (!isRecord(payload)) {
    return Response.json({ error: "Submit a valid quiz response." }, { status: 400 });
  }

  const { learnerId, language, answers } = payload;
  if (
    !isLearnerId(learnerId) ||
    typeof language !== "string" ||
    !isRecord(answers)
  ) {
    return Response.json({ error: "The quiz response is missing valid details." }, { status: 400 });
  }

  const quiz = Object.hasOwn(QUIZZES_BY_LANGUAGE, language)
    ? QUIZZES_BY_LANGUAGE[language]
    : undefined;
  if (!quiz) {
    return Response.json({ error: "That language quiz was not found." }, { status: 404 });
  }

  const hasInvalidAnswers =
    Object.keys(answers).length !== quiz.questions.length ||
    quiz.questions.some((item) => {
      const answer = answers[item.id];
      return (
        typeof answer !== "number" ||
        !Number.isInteger(answer) ||
        answer < 0 ||
        answer >= item.options.length
      );
    });
  if (hasInvalidAnswers) {
    return Response.json(
      { error: "Answer every question before submitting the quiz." },
      { status: 400 },
    );
  }

  const correctCount = quiz.questions.reduce(
    (count, item) =>
      count + (answers[item.id] === item.correctIndex ? 1 : 0),
    0,
  );
  const score = Math.round((correctCount / quiz.questions.length) * 100);
  const passed = score >= PASSING_SCORE;
  const attemptId = crypto.randomUUID();
  const attemptedAt = new Date();

  try {
    const database = await getMongoDatabase();
    await database.collection<QuizAttemptDocument>("quizAttempts").insertOne({
      _id: attemptId,
      learnerId,
      language,
      score,
      correctCount,
      totalQuestions: quiz.questions.length,
      passed,
      attemptedAt,
    });

    return Response.json(
      {
        attemptId,
        correctCount,
        totalQuestions: quiz.questions.length,
        score,
        passed,
        review: quiz.questions.map(({ id, correctIndex }) => ({
          id,
          correctIndex,
        })),
      },
      { status: 201 },
    );
  } catch (error) {
    return mongoErrorResponse(error);
  }
}

// claymorphism: applied to src\app\api\quiz-attempts\route.ts
