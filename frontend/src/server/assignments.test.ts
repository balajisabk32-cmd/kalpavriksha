import { randomUUID } from "node:crypto";
import { sql } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { classTodos, createAssignment, gradebook, isFor, markSubmission, scoreOf, studentAssignments, submitAssignment } from "./assignments";
import { createDatabase, type Database } from "./db/connect";
import { createStaff, createStudent } from "./people";
import { placeItem, savePracticeSet, setSubjectPublished, type StoredSet } from "./practice";
import { fileStore } from "./storage";

const placed = placeItem({
  class_num: 10,
  subject: "maths",
  chapter: "Chapter 1: Relations and Functions",
  chapter_folder: "chapter-01-relations-and-functions",
  file_name: "exercise-1.1.md",
  relative_path: "class-10/english-medium/maths/chapter-01-relations-and-functions/exercise-1.1.md",
  medium: "english-medium",
  term: null,
  status: "done",
} as never);

const mcq = (n: number) => ({ label: String(n), q: `Question ${n}?`, a: "(b) right", mcq: { options: [{ key: "a", text: "x" }, { key: "b", text: "y" }], answer: "b" } });
const body: StoredSet = { title: "Exercise 1.1", sections: [{ title: "Choose", items: [mcq(1), mcq(2), mcq(3)] }] };

describe("assignments", () => {
  let db: Database;
  const key = `practice/sets/test-assign-${randomUUID()}.json`;
  beforeAll(async () => {
    db = await createDatabase({ dataDir: "memory" });
    await (await fileStore()).put(key, new TextEncoder().encode(JSON.stringify(body)), "application/json");
  }, 60_000);
  afterAll(async () => {
    await (await fileStore()).remove(key);
  });
  beforeEach(async () => {
    await db.execute(sql`truncate assignments, assignment_submissions, practice_chapters, practice_sets, practice_progress, quiz_attempts, users restart identity cascade`);
    await savePracticeSet(db, { placed: placed as never, appChapterId: "c10-math-ch1", kind: "exercise", number: "1.1", title: "Exercise 1.1", itemCount: 3, mcqCount: 3, storageKey: key, contentHash: "h", sourcePath: "x/1.1.md" });
    await setSubjectPublished(db, "c10-math", "en", true);
  });

  async function setup() {
    const teacher = await createStaff(db, { displayName: "Teacher", role: "teacher", username: "teacher1" });
    const a = await createAssignment(db, { standard: 10, medium: "en", chapterId: "c10-math-ch1", title: "Homework 1", dueAt: new Date(Date.now() + 86_400_000), mcqCount: 5, short: [{ q: "Explain a relation.", marks: 4 }, { q: "  ", marks: 2 }], createdBy: teacher.userId });
    const en = await createStudent(db, { displayName: "Ravi", standard: 10, medium: "en" }, null);
    const ta = await createStudent(db, { displayName: "Meena", standard: 10, medium: "ta" }, null);
    return { a, en: { id: en.userId, student: { standard: 10, medium: "en" as const } }, ta: { id: ta.userId, student: { standard: 10, medium: "ta" as const } } };
  }

  it("copies the chapter's MCQs and the typed short questions", async () => {
    const { a } = await setup();
    expect(a.questions.filter((q) => q.kind === "mcq")).toHaveLength(3); // the chapter has only 3
    expect(a.questions.filter((q) => q.kind === "short")).toEqual([{ kind: "short", q: "Explain a relation.", marks: 4 }]); // blank line dropped
  });

  it("refuses a chapter from another class", async () => {
    const t = await createStaff(db, { displayName: "T", role: "teacher", username: "teacher2" });
    await expect(createAssignment(db, { standard: 9, medium: "en", chapterId: "c10-math-ch1", title: "X", dueAt: new Date(), mcqCount: 1, short: [], createdBy: t.userId })).rejects.toThrow();
  });

  it("marks MCQs on submit, short answers by the teacher, once per student, only for their medium", async () => {
    const { a, en, ta } = await setup();
    expect(await studentAssignments(db, ta)).toEqual([]);
    expect(await submitAssignment(db, ta, a.id, [])).toBeNull();

    const sub = await submitAssignment(db, en, a.id, ["b", "a", "b", "A relation is a set of pairs."]);
    expect(sub!.mcqCorrect).toBe(2);
    expect(scoreOf(a.questions, sub!)).toEqual({ got: 2, max: 7, pending: true });
    expect(await submitAssignment(db, en, a.id, ["b", "b", "b", ""])).toBeNull(); // only once

    await expect(markSubmission(db, sub!.id, [null, null, null, 5], "")).rejects.toThrow(); // over the max
    await markSubmission(db, sub!.id, [null, null, null, 3.5], "Good");
    const [mine] = await studentAssignments(db, en);
    expect(scoreOf(a.questions, mine!.submission!)).toEqual({ got: 5.5, max: 7, pending: false });
    expect(mine!.submission!.comment).toBe("Good");

    const book = await gradebook(db, 10);
    const byName = Object.fromEntries(book.rows.map((r) => [r.name, r]));
    expect(byName.Ravi!.cells).toEqual([{ percent: 79, pending: false, late: false }]);
    expect(byName.Ravi!.average).toBe(79);
    expect(byName.Meena!.cells).toEqual(["na"]);
  });

  it("counts open assignments and answers waiting for marking per class", async () => {
    const { a, en } = await setup();
    expect(await classTodos(db)).toEqual({ 10: { open: 1, toMark: 0 } });
    const sub = await submitAssignment(db, en, a.id, ["b", "a", "b", "A relation is a set of pairs."]);
    expect(await classTodos(db)).toEqual({ 10: { open: 1, toMark: 1 } });
    await markSubmission(db, sub!.id, [null, null, null, 3], "");
    expect(await classTodos(db, new Date(Date.now() + 2 * 86_400_000))).toEqual({}); // marked, and past due
  });

  it("gives a Class 11–12 assignment only to students of a stream that has the subject", () => {
    const bio = { standard: 12, medium: "en" as const, chapterId: "c12-biology-ch1" };
    const english = { ...bio, chapterId: "c12-english-ch1" };
    const student = (groupId: string | null) => ({ standard: 12, medium: "en" as const, groupId });
    expect(isFor(bio, student("cs"))).toBe(false);
    expect(isFor(bio, student("biology"))).toBe(true);
    expect(isFor(bio, student(null))).toBe(true); // no stream set yet: everything
    expect(isFor(english, student("cs"))).toBe(true); // languages are in every stream
    expect(isFor({ ...bio, medium: "ta" }, student("biology"))).toBe(false);
  });
});
