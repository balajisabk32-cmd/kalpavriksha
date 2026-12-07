"use server";

import { revalidatePath } from "next/cache";
import { getAssignment, submitAssignment } from "@/server/assignments";
import { requireUser } from "@/server/auth/current-user";
import { getDb } from "@/server/db";

export type SubmitState = { error?: "already" | "server" };

export async function submitAssignmentAction(_prev: SubmitState, form: FormData): Promise<SubmitState> {
  const me = await requireUser(["student"], "/assignments");
  const id = Number(form.get("id"));
  try {
    const db = await getDb();
    const a = Number.isInteger(id) ? await getAssignment(db, id) : null;
    const answers = (a?.questions ?? []).map((_, i) => String(form.get(`q${i}`) ?? ""));
    if (!(await submitAssignment(db, me, id, answers))) return { error: "already" };
  } catch (err) {
    console.error(err);
    return { error: "server" };
  }
  revalidatePath("/assignments", "layout");
  return {};
}
