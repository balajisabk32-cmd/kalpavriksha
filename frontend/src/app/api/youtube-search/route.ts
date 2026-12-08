import { getSessionUser } from "@/server/auth/current-user";
import { findChapter } from "@/server/content";

export type SearchResult = { id: string; title: string; channel: string; thumb: string };

const MONTH = 30 * 24 * 60 * 60;

/** One YouTube search, kept in Next's data cache for 30 days (the free quota is ~100 searches a day). */
async function search(q: string, education: boolean): Promise<SearchResult[]> {
  const url = new URL("https://www.googleapis.com/youtube/v3/search");
  url.search = new URLSearchParams({
    part: "snippet",
    type: "video",
    maxResults: "12",
    safeSearch: "strict",
    videoEmbeddable: "true",
    ...(education ? { videoCategoryId: "27" } : {}),
    q,
    key: process.env.YOUTUBE_API_KEY!,
  }).toString();
  const res = await fetch(url, { next: { revalidate: MONTH } });
  if (!res.ok) throw new Error(`YouTube search ${res.status}`);
  const body = (await res.json()) as { items?: { id: { videoId?: string }; snippet: { title: string; channelTitle: string; thumbnails: { medium?: { url: string } } } }[] };
  return (body.items ?? []).flatMap((it) => (it.id.videoId ? [{ id: it.id.videoId, title: it.snippet.title, channel: it.snippet.channelTitle, thumb: it.snippet.thumbnails.medium?.url ?? "" }] : []));
}

/** `?chapter=c10-math-ch3&medium=ta` → YouTube explanation videos for that lesson (strict SafeSearch, embeddable only). */
export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  if (!process.env.YOUTUBE_API_KEY) return Response.json({ results: [], configured: false });
  const url = new URL(request.url);
  const found = findChapter(url.searchParams.get("chapter") ?? "");
  if (!found || (user.student && user.student.standard !== found.standard)) return Response.json({ error: "not_found" }, { status: 404 });
  const ta = url.searchParams.get("medium") === "ta";
  // "Term 1 - Ch 2: Fractions" → "Fractions"
  const title = found.chapter.title[ta ? "ta" : "en"].replace(/^.*?:\s*/, "");
  const base = `${title} ${found.subject.name.en} class ${found.standard}`;
  // Samacheer Kalvi (TN State Board) videos first; the plain query only when there are none.
  const q = `${base} samacheer kalvi ${ta ? "tamil medium" : "english medium"}`;
  try {
    let results = await search(q, true);
    if (!results.length) results = await search(q, false); // many teachers don't file their videos under Education
    if (!results.length) results = await search(`${base} ${ta ? "tamil" : "english"} explanation`, false);
    return Response.json({ results, query: q, configured: true }, { headers: { "Cache-Control": "private, max-age=3600" } });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "search_failed" }, { status: 502 });
  }
}
