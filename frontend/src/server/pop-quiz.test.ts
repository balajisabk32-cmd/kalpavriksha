import { sql } from "drizzle-orm";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createDatabase, type Database } from "./db/connect";
import { contentUnits, videos } from "./db/schema";
import { createStudent } from "./people";
import {
  answerPopQuestion,
  createPopQuestion,
  deletePopQuestion,
  listPopQuestionsForChapter,
  listPopQuestionsForVideos,
  popQuizSummaries,
  updatePopQuestion,
} from "./pop-quiz";

describe("video pop quizzes", () => {
  let db: Database;
  let videoId: number;

  beforeAll(async () => {
    db = await createDatabase({ dataDir: "memory" });
  }, 60_000);

  beforeEach(async () => {
    await db.execute(sql`truncate video_pop_answers, video_pop_questions, videos, content_units, users restart identity cascade`);
    const [unit] = await db
      .insert(contentUnits)
      .values({ standard: 10, subjectId: "c10-math", medium: "en", term: null, unitNo: 1, title: "Relations", chapterId: "c10-math-ch1" })
      .returning();
    const [v] = await db
      .insert(videos)
      .values({ unitId: unit!.id, kind: "lesson", title: "Intro", youtubeId: "abc12345678", position: 1 })
      .returning();
    videoId = v!.id;
  });

  it("creates, lists, updates and deletes pop questions", async () => {
    const bad = await createPopQuestion(db, {
      videoId: 9999,
      chapterId: "c10-math-ch1",
      atSeconds: 30,
      question: "Q?",
      options: [{ key: "a", text: "1" }, { key: "b", text: "2" }],
      answer: "a",
    });
    expect(bad).toBeNull();

    const created = await createPopQuestion(db, {
      videoId,
      chapterId: "c10-math-ch1",
      atSeconds: 30,
      question: "What is 2 + 2?",
      options: [{ key: "a", text: "3" }, { key: "b", text: "4" }],
      answer: "b",
      explanation: "Two plus two is four.",
    });
    expect(created).not.toBeNull();
    expect(created!.atSeconds).toBe(30);

    const byVideo = await listPopQuestionsForVideos(db, [videoId]);
    expect(byVideo).toHaveLength(1);
    expect(await listPopQuestionsForChapter(db, "c10-math-ch1")).toHaveLength(1);

    const updated = await updatePopQuestion(db, created!.id, { atSeconds: 45, answer: "a" });
    expect(updated?.atSeconds).toBe(45);
    expect(updated?.answer).toBe("a");

    expect(await deletePopQuestion(db, created!.id)).toBe(true);
    expect(await listPopQuestionsForVideos(db, [videoId])).toHaveLength(0);
  });

  it("checks answers on the server, enforces class scope, and summarizes per chapter", async () => {
    const r1 = await createPopQuestion(db, {
      videoId,
      chapterId: "c10-math-ch1",
      atSeconds: 30,
      question: "Q1?",
      options: [{ key: "a", text: "x" }, { key: "b", text: "y" }],
      answer: "b",
      explanation: "Because y.",
    });
    const r2 = await createPopQuestion(db, {
      videoId,
      chapterId: "c10-math-ch1",
      atSeconds: 90,
      question: "Q2?",
      options: [{ key: "a", text: "m" }, { key: "b", text: "n" }],
      answer: "a",
      explanation: "Because m.",
    });

    const { userId: s10 } = await createStudent(db, { displayName: "Ravi", standard: 10, medium: "en" }, null);
    const { userId: s9 } = await createStudent(db, { displayName: "Meena", standard: 9, medium: "en" }, null);

    // Wrong class student is blocked
    expect(await answerPopQuestion(db, { userId: s9, questionId: r1!.id, selectedKey: "b", studentStandard: 9 })).toBeNull();

    // Right and wrong answers
    const a1 = await answerPopQuestion(db, { userId: s10, questionId: r1!.id, selectedKey: "b", studentStandard: 10 });
    expect(a1).toEqual({ right: true, answer: "b", explanation: "Because y." });

    const a2 = await answerPopQuestion(db, { userId: s10, questionId: r2!.id, selectedKey: "b", studentStandard: 10 });
    expect(a2).toEqual({ right: false, answer: "a", explanation: "Because m." });
    // Answering again after seeing the answer gives feedback but keeps the first (wrong) answer as the score.
    expect((await answerPopQuestion(db, { userId: s10, questionId: r2!.id, selectedKey: "a", studentStandard: 10 }))!.right).toBe(true);

    const summary = await popQuizSummaries(db, [s10, s9]);
    expect(summary.get(s10)).toHaveLength(1);
    expect(summary.get(s10)![0]).toMatchObject({ chapterId: "c10-math-ch1", correct: 1, total: 2 });
    expect(summary.has(s9)).toBe(false);
  });
});
