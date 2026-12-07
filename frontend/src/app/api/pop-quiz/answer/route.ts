import { z } from "zod";
import { getSessionUser } from "@/server/auth/current-user";
import { getDb } from "@/server/db";
import { answerPopQuestion } from "@/server/pop-quiz";

const NO_STORE = { headers: { "Cache-Control": "private, no-store" } };

const answerBody = z.object({
  questionId: z.number().int().positive(),
  selectedKey: z.string().trim().min(1).max(8),
});

/** Saves a student's (or staff previewer's) answer to a video pop question. */
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });

  const parsed = answerBody.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });

  const result = await answerPopQuestion(await getDb(), {
    userId: user.id,
    questionId: parsed.data.questionId,
    selectedKey: parsed.data.selectedKey,
    studentStandard: user.student ? user.student.standard : null,
  });
  if (!result) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json(result, NO_STORE);
}
