import { getMongoDatabase } from "@/lib/mongodb";
import { getRequestId } from "@/lib/request-id";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: Request) {
  const requestId = getRequestId(request);
  const startedAt = Date.now();
  let database: "ok" | "unavailable" = "unavailable";

  try {
    const db = await getMongoDatabase();
    await db.command({ ping: 1 });
    database = "ok";
  } catch {
    database = "unavailable";
  }

  const healthy = database === "ok";
  return Response.json(
    {
      status: healthy ? "ok" : "degraded",
      database,
      latencyMs: Date.now() - startedAt,
      uptimeSeconds: Math.round(process.uptime()),
      checkedAt: new Date().toISOString(),
    },
    {
      status: healthy ? 200 : 503,
      headers: {
        "Cache-Control": "no-store",
        "x-request-id": requestId,
      },
    },
  );
}
