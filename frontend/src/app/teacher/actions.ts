"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ErrorCode } from "@/modules/staff/copy";
import { createAssignment, deleteAssignment, markSubmission } from "@/server/assignments";
import { requireUser } from "@/server/auth/current-user";
import { getDb } from "@/server/db";
import { InputError } from "@/server/people";

export type AssignState = { error?: ErrorCode; ok?: boolean };

const text = (form: FormData, key: string) => {
  const v = form.get(key);
  return typeof v === "string" ? v : "";
};

function fail(err: unknown): AssignState {
  if (err instanceof InputError) return { error: err.code };
  console.error(err);
  return { error: "server" };
}

export async function createAssignmentAction(_prev: AssignState, form: FormData): Promise<AssignState> {
  const me = await requireUser(["teacher", "admin"], "/teacher");
  const standard = Number(text(form, "standard"));
  const due = text(form, "due");
  try {
    await createAssignment(await getDb(), {
      standard,
      medium: text(form, "medium") === "ta" ? "ta" : "en",
      chapterId: text(form, "chapter"),
      title: text(form, "title"),
      // A date picked in India: due at the end of that day, IST.
      dueAt: /^\d{4}-\d{2}-\d{2}$/.test(due) ? new Date(`${due}T23:59:59+05:30`) : new Date(NaN),
      mcqCount: Number(text(form, "mcqs")) || 0,
      short: text(form, "short")
        .split(/\r?\n/)
        .map((q) => ({ q, marks: Number(text(form, "shortMarks")) })),
      createdBy: me.id,
    });
  } catch (err) {
    return fail(err);
  }
  revalidatePath(`/teacher/class/${standard}`, "layout");
  return { ok: true };
}

export async function deleteAssignmentAction(form: FormData) {
  await requireUser(["teacher", "admin"], "/teacher");
  const id = Number(text(form, "id"));
  const standard = Number(text(form, "standard"));
  if (Number.isInteger(id)) await deleteAssignment(await getDb(), id);
  revalidatePath(`/teacher/class/${standard}`, "layout");
  redirect(`/teacher/class/${standard}/assignments`);
}

export async function markAction(_prev: AssignState, form: FormData): Promise<AssignState> {
  await requireUser(["teacher", "admin"], "/teacher");
  const id = Number(text(form, "submission"));
  const marks = form.getAll("mark").map((v) => (v === "" ? null : Number(v)));
  try {
    const assignmentId = await markSubmission(await getDb(), id, marks, text(form, "comment"));
    revalidatePath(`/teacher/assignments/${assignmentId}`);
  } catch (err) {
    return fail(err);
  }
  return { ok: true };
}
