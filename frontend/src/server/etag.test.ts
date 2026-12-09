import { describe, expect, it } from "vitest";
import { cachedJson } from "./etag";

describe("cachedJson", () => {
  it("sends the body once, then 304 while it is unchanged", async () => {
    const first = cachedJson(new Request("http://x/a"), { a: 1 });
    expect(first.status).toBe(200);
    expect(await first.json()).toEqual({ a: 1 });
    const etag = first.headers.get("etag")!;
    expect(cachedJson(new Request("http://x/a", { headers: { "If-None-Match": `W/${etag}` } }), { a: 1 }).status).toBe(304);
    expect(cachedJson(new Request("http://x/a", { headers: { "If-None-Match": etag } }), { a: 2 }).status).toBe(200);
  });
});
