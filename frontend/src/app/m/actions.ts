"use server";

import { requireUser } from "@/server/auth/current-user";
import { getDb } from "@/server/db";
import { chooseOwnStream, InputError } from "@/server/people";

/** A Class 11–12 student without a stream picks one (see chooseOwnStream). */
export async function chooseStreamAction(groupId: string): Promise<{ ok: boolean }> {
  const me = await requireUser(["student"], "/m/learn");
  try {
    return { ok: await chooseOwnStream(await getDb(), me.id, String(groupId)) };
  } catch (err) {
    if (err instanceof InputError) return { ok: false };
    throw err;
  }
}
