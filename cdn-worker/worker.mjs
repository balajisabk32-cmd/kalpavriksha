// Cloudflare Worker: serves textbook PDFs from the private Backblaze B2 bucket, cached at Cloudflare's edge.
// Settings (Worker → Settings → Variables): B2_KEY_ID, B2_KEY (secret), B2_BUCKET, ALLOWED_ORIGIN (the site, e.g. https://example.org).
// Must run on a custom domain (books.<domain>): the cache does nothing on *.workers.dev.

const TEXTBOOK = /^\/textbooks\/[A-Za-z0-9/_.-]+\.pdf$/;
let auth; // B2 login, reused by this Worker instance

async function b2Login(env) {
  if (auth && auth.until > Date.now()) return auth;
  const res = await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
    headers: { Authorization: "Basic " + btoa(`${env.B2_KEY_ID}:${env.B2_KEY}`) },
  });
  if (!res.ok) throw new Error(`B2 login failed: ${res.status}`);
  const j = await res.json();
  // B2 tokens last 24 hours; renew well before that.
  auth = { token: j.authorizationToken, downloadUrl: j.apiInfo.storageApi.downloadUrl, until: Date.now() + 20 * 3600e3 };
  return auth;
}

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      // pdf.js needs these to load a book page by page instead of all at once.
      "Access-Control-Expose-Headers": "Accept-Ranges, Content-Range, Content-Length",
    };
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: { ...cors, "Access-Control-Allow-Methods": "GET, HEAD", "Access-Control-Allow-Headers": "Range", "Access-Control-Max-Age": "86400" },
      });
    }
    const url = new URL(request.url);
    if ((request.method !== "GET" && request.method !== "HEAD") || !TEXTBOOK.test(url.pathname) || url.pathname.includes("..")) {
      return new Response("Not found", { status: 404, headers: cors });
    }

    const cacheKey = url.origin + url.pathname;
    const range = request.headers.get("Range");
    const lookup = new Request(cacheKey, range ? { headers: { Range: range } } : {});
    let res = await caches.default.match(lookup);
    if (!res) {
      const { token, downloadUrl } = await b2Login(env);
      const b2 = await fetch(`${downloadUrl}/file/${env.B2_BUCKET}${url.pathname}`, { headers: { Authorization: token } });
      if (b2.status === 404) return new Response("Not found", { status: 404, headers: cors });
      if (!b2.ok) return new Response("Storage error", { status: 502, headers: cors });
      // Book keys are random and never reused, so a cached copy never goes stale.
      const headers = new Headers({ "Content-Type": "application/pdf", "Cache-Control": "public, max-age=31536000, immutable" });
      if (b2.headers.has("Content-Length")) headers.set("Content-Length", b2.headers.get("Content-Length"));
      await caches.default.put(cacheKey, new Response(b2.body, { headers }));
      res = await caches.default.match(lookup);
      if (!res) return new Response("Cache error", { status: 502, headers: cors });
    }
    const out = new Response(request.method === "HEAD" ? null : res.body, res);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    out.headers.set("Accept-Ranges", "bytes");
    return out;
  },
};
