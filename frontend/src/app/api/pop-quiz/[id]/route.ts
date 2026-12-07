import { z } from "zod";
import { getSessionUser } from "@/server/auth/current-user";
import { getDb } from "@/server/db";
import { deletePopQuestion, updatePopQuestion } from "@/server/pop-quiz";

const NO_STORE = { headers: { "Cache-Control": "private, no-store" } };

const patchBody = z.object({
  atSeconds: z.number().int().min(0).max(6 * 60 * 60).optional(),
  question: z.string().trim().min(1).max(1000).optional(),
  options: z.array(z.object({ key: z.string().trim().min(1).max(8), text: z.string().trim().min(1).max(500) })).min(2).max(6).optional(),
  answer: z.string().trim().min(1).max(8).optional(),
  explanation: z.string().trim().max(1500).optional(),
});

/** Staff only: edit a pop question. */
export async function PATCH(request: Request, ctx: RouteContext<"/api/pop-quiz/[id]">) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  if (user.role === "student") return Response.json({ error: "forbidden" }, { status: 403 });

  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "not_found" }, { status: 404 });

  const parsed = patchBody.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });

  const updated = await updatePopQuestion(await getDb(), id, parsed.data);
  if (!updated) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json({ question: updated }, NO_STORE);
}

/** Staff only: delete a pop question. */
export async function DELETE(_request: Request, ctx: RouteContext<"/api/pop-quiz/[id]">) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  if (user.role === "student") return Response.json({ error: "forbidden" }, { status: 403 });

  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id <= 0) return Response.json({ error: "not_found" }, { status: 404 });

  const ok = await deletePopQuestion(await getDb(), id);
  if (!ok) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json({ ok: true }, NO_STORE);
}
