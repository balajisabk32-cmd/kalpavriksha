// node --test cdn-worker   (fakes B2 and Cloudflare's cache; checks routing, CORS and caching)
import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./worker.mjs";

const env = { B2_KEY_ID: "id", B2_KEY: "key", B2_BUCKET: "kv", ALLOWED_ORIGIN: "https://site.test" };
const store = new Map();
globalThis.caches = {
  default: {
    match: async (req) => {
      const hit = store.get(req.url);
      return hit && new Response(hit, { headers: { "Content-Type": "application/pdf" } });
    },
    put: async (url, res) => void store.set(url, await res.text()),
  },
};
const b2Calls = [];
globalThis.fetch = async (url, init) => {
  b2Calls.push(url);
  if (url.includes("b2_authorize_account")) {
    return Response.json({ authorizationToken: "tok", apiInfo: { storageApi: { downloadUrl: "https://f004.test" } } });
  }
  assert.equal(init.headers.Authorization, "tok");
  return url.endsWith("/missing.pdf") ? new Response("", { status: 404 }) : new Response("%PDF-book");
};
const get = (path, method = "GET") => worker.fetch(new Request(`https://books.test${path}`, { method }), env);

test("only textbook PDFs are served", async () => {
  assert.equal((await get("/practice/sets/abc.json")).status, 404);
  assert.equal((await get("/textbooks/../secret.pdf")).status, 404);
  assert.equal((await get("/textbooks/m/en/x.pdf", "POST")).status, 404);
  assert.equal(b2Calls.length, 0);
});

test("first read comes from B2, later reads from the cache", async () => {
  const first = await get("/textbooks/maths-9/en/abc.pdf");
  assert.equal(await first.text(), "%PDF-book");
  assert.equal(first.headers.get("Access-Control-Allow-Origin"), "https://site.test");
  assert.equal(b2Calls.at(-1), "https://f004.test/file/kv/textbooks/maths-9/en/abc.pdf");
  const calls = b2Calls.length;
  assert.equal(await (await get("/textbooks/maths-9/en/abc.pdf")).text(), "%PDF-book");
  assert.equal(b2Calls.length, calls);
});

test("missing book is 404, preflight allows Range", async () => {
  assert.equal((await get("/textbooks/m/en/missing.pdf")).status, 404);
  const pre = await get("/textbooks/m/en/x.pdf", "OPTIONS");
  assert.equal(pre.headers.get("Access-Control-Allow-Headers"), "Range");
});
