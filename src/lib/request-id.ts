const REQUEST_ID_HEADER = "x-request-id";
const SAFE_REQUEST_ID = /^[a-zA-Z0-9._-]{8,128}$/;

export function getRequestId(request: Request): string {
  const incoming = request.headers.get(REQUEST_ID_HEADER)?.trim();
  if (incoming && SAFE_REQUEST_ID.test(incoming)) {
    return incoming;
  }

  try {
    return crypto.randomUUID();
  } catch {
    return `req-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}
