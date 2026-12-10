import { RateLimiter } from "@/lib/rate-limiter";
import { getRequestId } from "@/lib/request-id";

type RateLimitBucket = {
  limiter: RateLimiter;
  lastUsed: number;
};

type RateLimitGlobal = typeof globalThis & {
  _w3schoolRateLimitBuckets?: Map<string, RateLimitBucket>;
};

const globalForRateLimit = globalThis as RateLimitGlobal;
const buckets =
  globalForRateLimit._w3schoolRateLimitBuckets ??
  (globalForRateLimit._w3schoolRateLimitBuckets = new Map());

const MAX_BUCKETS = 10_000;
const BUCKET_IDLE_MS = 10 * 60_000;

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (
    forwarded ||
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    "unknown"
  );
}

/**
 * Applies a best-effort per-instance token bucket. A shared store is still
 * recommended for multi-instance production deployments.
 */
export function enforceRateLimit(
  request: Request,
  bucketName: string,
  capacity: number,
  refillPerSecond: number,
): Response | null {
  const now = Date.now();
  const key = `${bucketName}:${getClientIp(request)}`;
  let bucket = buckets.get(key);

  if (!bucket) {
    bucket = {
      limiter: new RateLimiter(capacity, refillPerSecond),
      lastUsed: now,
    };
    buckets.set(key, bucket);
  }

  bucket.lastUsed = now;

  if (buckets.size > MAX_BUCKETS) {
    const cutoff = now - BUCKET_IDLE_MS;
    for (const [bucketKey, entry] of buckets) {
      if (entry.lastUsed < cutoff) {
        buckets.delete(bucketKey);
      }
    }
  }

  if (bucket.limiter.tryConsume()) {
    return null;
  }

  return Response.json(
    { error: "Too many requests. Please wait a moment and try again." },
    {
      status: 429,
      headers: {
        "Cache-Control": "no-store",
        "Retry-After": "60",
        "x-request-id": getRequestId(request),
      },
    },
  );
}

type JsonBodyResult =
  | { ok: true; value: unknown }
  | { ok: false; response: Response };

export async function readJsonBody(
  request: Request,
  maxBytes: number,
  tooLargeMessage: string,
): Promise<JsonBodyResult> {
  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return {
      ok: false,
      response: Response.json(
        { error: tooLargeMessage },
        { status: 413, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }

  if (!request.body) {
    return {
      ok: false,
      response: Response.json(
        { error: "Submit a valid JSON request." },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let receivedBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      if (!value) {
        continue;
      }

      receivedBytes += value.byteLength;
      if (receivedBytes > maxBytes) {
        await reader.cancel();
        return {
          ok: false,
          response: Response.json(
            { error: tooLargeMessage },
            { status: 413, headers: { "Cache-Control": "no-store" } },
          ),
        };
      }
      chunks.push(value);
    }
  } catch {
    return {
      ok: false,
      response: Response.json(
        { error: "Submit a valid JSON request." },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }

  const bytes = new Uint8Array(receivedBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return {
      ok: true,
      value: JSON.parse(new TextDecoder().decode(bytes)),
    };
  } catch {
    return {
      ok: false,
      response: Response.json(
        { error: "Submit a valid JSON request." },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      ),
    };
  }
}

export function sanitizeDisplayName(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const sanitized = value
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return sanitized.length >= 2 && sanitized.length <= 100 ? sanitized : null;
}

export function jsonNoStore(body: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("Cache-Control", "no-store");
  return Response.json(body, { ...init, headers });
}

// claymorphism: applied to src\lib\api-guard.ts
