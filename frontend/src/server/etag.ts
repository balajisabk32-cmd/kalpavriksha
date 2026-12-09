import { createHash } from "node:crypto";

/**
 * JSON for content the phone asks for again on every visit. The phone keeps
 * its copy but checks it each time (`no-cache`); when nothing changed the
 * answer is an empty 304, so only the first open costs mobile data and an
 * admin's edit still shows at once.
 */
export function cachedJson(request: Request, body: unknown): Response {
  const text = JSON.stringify(body);
  const etag = `"${createHash("sha1").update(text).digest("base64url")}"`;
  const headers = { "Cache-Control": "private, no-cache", ETag: etag, Vary: "Cookie" };
  const sent = request.headers.get("if-none-match");
  if (sent && sent.split(",").some((t) => t.trim().replace(/^W\//, "") === etag)) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(text, { headers: { ...headers, "Content-Type": "application/json" } });
}
