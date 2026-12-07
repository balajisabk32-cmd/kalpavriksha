/**
 * Pop quizzes during videos (Phase 4): teachers attach MCQs to videos at specific
 * timestamps; playback pauses when reaching them, students answer, and scores
 * are saved per chapter.
 */
import { asc, eq, inArray, sql } from "drizzle-orm";
import type { Database } from "./db/connect";
import { videoPopAnswers, videoPopQuestions, videos } from "./db/schema";

export type PopQuestionOption = { key: string; text: string };

export type PopQuestion = {
  id: number;
  videoId: number;
  chapterId: string;
  atSeconds: number;
  question: string;
  options: PopQuestionOption[];
  answer: string;
  explanation: string;
  sourceSetId: number | null;
  sourceItem: number | null;
};

export type StudentPopQuestion = Omit<PopQuestion, "answer" | "explanation" | "sourceSetId" | "sourceItem">;

function toPopQuestion(row: typeof videoPopQuestions.$inferSelect): PopQuestion {
  return {
    id: row.id,
    videoId: row.videoId,
    chapterId: row.chapterId,
    atSeconds: row.atSeconds,
    question: row.question,
    options: Array.isArray(row.options) ? (row.options as PopQuestionOption[]) : [],
    answer: row.answer,
    explanation: row.explanation,
    sourceSetId: row.sourceSetId,
    sourceItem: row.sourceItem,
  };
}

export async function listPopQuestionsForVideos(db: Database, videoIds: readonly number[]): Promise<PopQuestion[]> {
  if (!videoIds.length) return [];
  const rows = await db
    .select()
    .from(videoPopQuestions)
    .where(inArray(videoPopQuestions.videoId, [...videoIds]))
    .orderBy(asc(videoPopQuestions.atSeconds), asc(videoPopQuestions.id));
  return rows.map(toPopQuestion);
}

export async function listPopQuestionsForChapter(db: Database, chapterId: string): Promise<PopQuestion[]> {
  const rows = await db
    .select()
    .from(videoPopQuestions)
    .where(eq(videoPopQuestions.chapterId, chapterId))
    .orderBy(asc(videoPopQuestions.videoId), asc(videoPopQuestions.atSeconds), asc(videoPopQuestions.id));
  return rows.map(toPopQuestion);
}

export async function createPopQuestion(
  db: Database,
  input: {
    videoId: number;
    chapterId: string;
    atSeconds: number;
    question: string;
    options: PopQuestionOption[];
    answer: string;
    explanation?: string;
    sourceSetId?: number | null;
    sourceItem?: number | null;
    createdBy?: string | null;
  },
): Promise<PopQuestion | null> {
  if (!Number.isInteger(input.videoId) || input.videoId <= 0) return null;
  if (!Number.isInteger(input.atSeconds) || input.atSeconds < 0) return null;
  const question = input.question.trim();
  const options = input.options.map((o) => ({ key: o.key.trim(), text: o.text.trim() })).filter((o) => o.key && o.text);
  if (!question || options.length < 2 || !options.some((o) => o.key === input.answer)) return null;

  const [video] = await db.select({ id: videos.id }).from(videos).where(eq(videos.id, input.videoId)).limit(1);
  if (!video) return null;

  const [row] = await db
    .insert(videoPopQuestions)
    .values({
      videoId: input.videoId,
      chapterId: input.chapterId,
      atSeconds: input.atSeconds,
      question,
      options,
      answer: input.answer,
      explanation: (input.explanation ?? "").trim(),
      sourceSetId: input.sourceSetId ?? null,
      sourceItem: input.sourceItem ?? null,
      createdBy: input.createdBy ?? null,
    })
    .returning();
  return row ? toPopQuestion(row) : null;
}

export async function updatePopQuestion(
  db: Database,
  id: number,
  input: {
    atSeconds?: number;
    question?: string;
    options?: PopQuestionOption[];
    answer?: string;
    explanation?: string;
  },
): Promise<PopQuestion | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  const [existing] = await db.select().from(videoPopQuestions).where(eq(videoPopQuestions.id, id)).limit(1);
  if (!existing) return null;

  const atSeconds = input.atSeconds ?? existing.atSeconds;
  if (!Number.isInteger(atSeconds) || atSeconds < 0) return null;

  const question = (input.question ?? existing.question).trim();
  const options = input.options
    ? input.options.map((o) => ({ key: o.key.trim(), text: o.text.trim() })).filter((o) => o.key && o.text)
    : (existing.options as PopQuestionOption[]);
  const answer = input.answer ?? existing.answer;
  if (!question || options.length < 2 || !options.some((o) => o.key === answer)) return null;

  const [row] = await db
    .update(videoPopQuestions)
    .set({
      atSeconds,
      question,
      options,
      answer,
      explanation: (input.explanation ?? existing.explanation).trim(),
      updatedAt: new Date(),
    })
    .where(eq(videoPopQuestions.id, id))
    .returning();
  return row ? toPopQuestion(row) : null;
}

export async function deletePopQuestion(db: Database, id: number): Promise<boolean> {
  if (!Number.isInteger(id) || id <= 0) return false;
  const deleted = await db.delete(videoPopQuestions).where(eq(videoPopQuestions.id, id)).returning({ id: videoPopQuestions.id });
  return deleted.length > 0;
}

export async function answerPopQuestion(
  db: Database,
  input: { userId: string; questionId: number; selectedKey: string; studentStandard?: number | null },
): Promise<{ right: boolean; answer: string; explanation: string } | null> {
  if (!Number.isInteger(input.questionId) || input.questionId <= 0) return null;
  const [q] = await db.select().from(videoPopQuestions).where(eq(videoPopQuestions.id, input.questionId)).limit(1);
  if (!q) return null;

  if (input.studentStandard != null) {
    const std = Number(/^c(\d+)-/.exec(q.chapterId)?.[1]);
    if (std !== input.studentStandard) return null;
  }

  const right = input.selectedKey === q.answer;
  const now = new Date();
  await db
    .insert(videoPopAnswers)
    .values({ userId: input.userId, questionId: q.id, selectedKey: input.selectedKey, right, answeredAt: now })
    // The first answer is the score: answering again after seeing the correct one only gets feedback.
    .onConflictDoNothing({ target: [videoPopAnswers.userId, videoPopAnswers.questionId] });

  return { right, answer: q.answer, explanation: q.explanation };
}

export type PopQuizChapterScore = { chapterId: string; correct: number; total: number; lastAt: string };

/** For the teacher's class list: per student, pop-quiz correct/total per chapter. */
export async function popQuizSummaries(db: Database, userIds: readonly string[]): Promise<Map<string, PopQuizChapterScore[]>> {
  if (!userIds.length) return new Map();
  const rows = await db
    .select({
      userId: videoPopAnswers.userId,
      chapterId: videoPopQuestions.chapterId,
      correct: sql<number>`sum(case when ${videoPopAnswers.right} then 1 else 0 end)::int`,
      total: sql<number>`count(*)::int`,
      lastAt: sql<string>`max(${videoPopAnswers.answeredAt})`,
    })
    .from(videoPopAnswers)
    .innerJoin(videoPopQuestions, eq(videoPopAnswers.questionId, videoPopQuestions.id))
    .where(inArray(videoPopAnswers.userId, [...userIds]))
    .groupBy(videoPopAnswers.userId, videoPopQuestions.chapterId)
    .orderBy(asc(videoPopQuestions.chapterId));

  const out = new Map<string, PopQuizChapterScore[]>();
  for (const r of rows) {
    const list = out.get(r.userId) ?? [];
    list.push({ chapterId: r.chapterId, correct: r.correct, total: r.total, lastAt: new Date(r.lastAt).toISOString() });
    out.set(r.userId, list);
  }
  return out;
}
