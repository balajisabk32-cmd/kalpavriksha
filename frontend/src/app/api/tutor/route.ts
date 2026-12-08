import { z } from "zod";
import { LOCALES } from "@/lib/i18n";
import { checkMessage, checkReply, MAX_MESSAGE_CHARS } from "@/lib/tutor-guard";
import { getSessionUser } from "@/server/auth/current-user";
import { getDb } from "@/server/db";
import { askTutor, countMessage, dailyLimit, moderate, tutorConfigured } from "@/server/tutor";

const Body = z.object({
  locale: z.enum(LOCALES),
  // The conversation so far, newest last; only the last few turns are kept.
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(4000) }))
    .min(1)
    .max(40),
});

const blocked = (reason: string) => Response.json({ blocked: reason });

/**
 * One tutor turn. Order matters: sign-in → rule check → daily limit →
 * AI safety check → answer → check the answer. Nothing unsafe reaches the model.
 */
export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "signed_out" }, { status: 401 });
  if (!(await tutorConfigured())) return Response.json({ error: "not_configured" }, { status: 503 });

  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });
  const history = parsed.data.messages.slice(-8);
  const last = history.at(-1);
  if (last?.role !== "user") return Response.json({ error: "bad_request" }, { status: 400 });

  // The browser already ran this check; run it again here, on every student turn, since requests can be forged.
  for (const m of history) {
    if (m.role !== "user") continue;
    const r = checkMessage(m.content.slice(0, MAX_MESSAGE_CHARS + 1));
    if (!r.ok) return blocked(r.reason);
  }

  const db = await getDb();
  const used = await countMessage(db, user.id);
  const limit = dailyLimit();
  if (used > limit) return Response.json({ error: "limit", limit }, { status: 429 });

  const flagged = await moderate(last.content);
  if (flagged) return blocked(flagged);

  const reply = await askTutor(user, parsed.data.locale, history);
  if (!reply) return Response.json({ error: "busy" }, { status: 503 });
  if (!checkReply(reply).ok) return blocked("unsafe");

  return Response.json({ reply, remaining: Math.max(0, limit - used) }, { headers: { "Cache-Control": "private, no-store" } });
}
