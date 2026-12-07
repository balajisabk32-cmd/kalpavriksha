import { z } from "zod";
import { subjectLanguage } from "@/lib/subject-language";
import { getSessionUser } from "@/server/auth/current-user";
import { findChapter } from "@/server/content";
import { getDb } from "@/server/db";
import type { Medium } from "@/server/db/schema";
import { createPopQuestion, listPopQuestionsForChapter } from "@/server/pop-quiz";
import { chapterQuestionBank } from "@/server/quiz";

const NO_STORE = { headers: { "Cache-Control": "private, no-store" } };

/** Staff only: list pop questions for a chapter and the chapter's MCQ bank. */
export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  if (user.role === "student") return Response.json({ error: "forbidden" }, { status: 403 });

  const url = new URL(request.url);
  const chapterId = url.searchParams.get("chapter") ?? "";
  const found = findChapter(chapterId);
  if (!found) return Response.json({ error: "not_found" }, { status: 404 });

  const asked = url.searchParams.get("medium");
  const medium: Medium = subjectLanguage(found.subject.id) ?? (asked === "ta" || asked === "en" ? asked : "en");
  const db = await getDb();
  const [questions, bank] = await Promise.all([
    listPopQuestionsForChapter(db, chapterId),
    chapterQuestionBank(db, { chapterId, medium, userId: user.id, drafts: true }),
  ]);
  return Response.json({ questions, bank }, NO_STORE);
}

const createBody = z.object({
  videoId: z.number().int().positive(),
  chapterId: z.string().min(1).max(80),
  atSeconds: z.number().int().min(0).max(6 * 60 * 60),
  question: z.string().trim().min(1).max(1000),
  options: z.array(z.object({ key: z.string().trim().min(1).max(8), text: z.string().trim().min(1).max(500) })).min(2).max(6),
  answer: z.string().trim().min(1).max(8),
  explanation: z.string().trim().max(1500).optional(),
  sourceSetId: z.number().int().positive().nullable().optional(),
  sourceItem: z.number().int().min(0).max(5000).nullable().optional(),
});

/** Staff only: add a pop question to a video. */
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  if (user.role === "student") return Response.json({ error: "forbidden" }, { status: 403 });

  const parsed = createBody.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });
  if (!findChapter(parsed.data.chapterId)) return Response.json({ error: "not_found" }, { status: 404 });

  const created = await createPopQuestion(await getDb(), { ...parsed.data, createdBy: user.id });
  if (!created) return Response.json({ error: "bad_request" }, { status: 400 });
  return Response.json({ question: created }, { status: 201, ...NO_STORE });
}
