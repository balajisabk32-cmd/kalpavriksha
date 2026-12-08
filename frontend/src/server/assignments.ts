/**
 * Assignments (Phase 5): a teacher sets work for a class on one chapter — MCQs
 * drawn from the chapter's question bank plus short questions they type. MCQs are
 * marked on submit; short answers wait in the teacher's marking queue.
 */
import { and, asc, desc, eq, gte, inArray, isNull, or, sql } from "drizzle-orm";
import ExcelJS from "exceljs";
import { filterSubjectsByGroup } from "@/lib/curriculum";
import { subjectLanguage } from "@/lib/subject-language";
import { findChapter } from "./content";
import type { Database } from "./db/connect";
import { assignments, assignmentSubmissions, users, type AssignmentQuestion, type Medium } from "./db/schema";
import { InputError, listStudents } from "./people";
import { popQuizSummaries } from "./pop-quiz";
import { buildQuiz, quizSummaries } from "./quiz";

export type Assignment = typeof assignments.$inferSelect;
export type Submission = typeof assignmentSubmissions.$inferSelect;
export type Score = { got: number; max: number; pending: boolean };

export const MAX_MCQS = 20;
export const MAX_SHORT = 10;

export function maxMarks(questions: readonly AssignmentQuestion[]): number {
  return questions.reduce((n, q) => n + (q.kind === "mcq" ? 1 : q.marks), 0);
}

/** Marks so far; `pending` while short answers are not marked yet. */
export function scoreOf(
  questions: readonly AssignmentQuestion[],
  sub: Pick<Submission, "mcqCorrect" | "shortMarks" | "markedAt">,
): Score {
  const hasShort = questions.some((q) => q.kind === "short");
  const short = (sub.shortMarks ?? []).reduce<number>((n, m) => n + (m ?? 0), 0);
  return { got: sub.mcqCorrect + short, max: maxMarks(questions), pending: hasShort && !sub.markedAt };
}

export const isPastDue = (a: Pick<Assignment, "dueAt">, now = new Date()) => a.dueAt < now;

export const percent = (s: Score) => (s.max ? Math.round((100 * s.got) / s.max) : 0);

export async function createAssignment(
  db: Database,
  o: {
    standard: number;
    medium: Medium;
    chapterId: string;
    title: string;
    dueAt: Date;
    mcqCount: number;
    short: readonly { q: string; marks: number }[];
    createdBy: string;
  },
): Promise<Assignment> {
  const found = findChapter(o.chapterId);
  if (!found || found.standard !== o.standard) throw new InputError("assignment");
  const title = o.title.trim();
  if (!title || title.length > 120 || Number.isNaN(o.dueAt.getTime())) throw new InputError("assignment");
  const short = o.short.map((s) => ({ q: s.q.trim(), marks: s.marks })).filter((s) => s.q);
  if (
    short.length > MAX_SHORT ||
    short.some((s) => s.q.length > 2000 || !Number.isInteger(s.marks) || s.marks < 1 || s.marks > 20)
  )
    throw new InputError("assignment");
  // Language subjects are the same for both mediums, so everyone in the class gets them.
  const medium = subjectLanguage(found.subject.id) ? null : o.medium;
  const count = Math.max(0, Math.min(MAX_MCQS, Math.floor(o.mcqCount)));
  const mcqs = count
    ? (
        await buildQuiz(db, { chapterId: o.chapterId, medium: medium ?? o.medium, userId: o.createdBy, drafts: false })
      ).slice(0, count)
    : [];
  const questions: AssignmentQuestion[] = [
    ...mcqs.map((q) => ({ kind: "mcq" as const, q: q.q, options: q.options, answer: q.answer })),
    ...short.map((s) => ({ kind: "short" as const, q: s.q, marks: s.marks })),
  ];
  if (!questions.length) throw new InputError("assignment");
  const [row] = await db
    .insert(assignments)
    .values({
      standard: o.standard,
      medium,
      chapterId: o.chapterId,
      title,
      dueAt: o.dueAt,
      questions,
      createdBy: o.createdBy,
    })
    .returning();
  return row!;
}

export async function deleteAssignment(db: Database, id: number) {
  await db.delete(assignments).where(eq(assignments.id, id));
}

export async function getAssignment(db: Database, id: number): Promise<Assignment | null> {
  const [row] = await db.select().from(assignments).where(eq(assignments.id, id));
  return row ?? null;
}

/** A class's assignments, newest due first, with how many were handed in and how many wait for marking. */
export async function classAssignments(db: Database, standard: number) {
  const list = await db
    .select()
    .from(assignments)
    .where(eq(assignments.standard, standard))
    .orderBy(desc(assignments.dueAt), desc(assignments.id));
  const subs = list.length
    ? await db
        .select({ assignmentId: assignmentSubmissions.assignmentId, markedAt: assignmentSubmissions.markedAt })
        .from(assignmentSubmissions)
        .where(
          inArray(
            assignmentSubmissions.assignmentId,
            list.map((a) => a.id),
          ),
        )
    : [];
  return list.map((a) => {
    const mine = subs.filter((s) => s.assignmentId === a.id);
    const hasShort = a.questions.some((q) => q.kind === "short");
    return { ...a, submitted: mine.length, toMark: hasShort ? mine.filter((s) => !s.markedAt).length : 0 };
  });
}

/** Per class: assignments not yet past due, and handed-in answers with short questions still to mark. For the teacher's class cards. */
export async function classTodos(
  db: Database,
  now = new Date(),
): Promise<Record<number, { open: number; toMark: number }>> {
  const [open, toMark] = await Promise.all([
    db
      .select({ standard: assignments.standard, n: sql<number>`count(*)::int` })
      .from(assignments)
      .where(gte(assignments.dueAt, now))
      .groupBy(assignments.standard),
    db
      .select({ standard: assignments.standard, n: sql<number>`count(*)::int` })
      .from(assignmentSubmissions)
      .innerJoin(assignments, eq(assignments.id, assignmentSubmissions.assignmentId))
      .where(and(isNull(assignmentSubmissions.markedAt), sql`${assignments.questions} @> '[{"kind":"short"}]'::jsonb`))
      .groupBy(assignments.standard),
  ]);
  const out: Record<number, { open: number; toMark: number }> = {};
  for (const r of open) (out[r.standard] ??= { open: 0, toMark: 0 }).open = r.n;
  for (const r of toMark) (out[r.standard] ??= { open: 0, toMark: 0 }).toMark = r.n;
  return out;
}

/** Every submission for one assignment with the student's name; unmarked first. */
export async function assignmentSubmissionsList(db: Database, assignmentId: number) {
  return db
    .select({ sub: assignmentSubmissions, name: users.displayName, username: users.username })
    .from(assignmentSubmissions)
    .innerJoin(users, eq(users.id, assignmentSubmissions.userId))
    .where(eq(assignmentSubmissions.assignmentId, assignmentId))
    .orderBy(asc(assignmentSubmissions.markedAt), asc(users.displayName));
}

type StudentInfo = { standard: number; medium: Medium; groupId?: string | null };
type Student = { id: string; student: StudentInfo | null };

/** Whether this student is meant to do this assignment: their class, medium and (Class 11–12) stream. No stream yet → every subject. */
export const isFor = (a: Pick<Assignment, "standard" | "medium" | "chapterId">, s: StudentInfo) => {
  if (a.standard !== s.standard || (a.medium !== null && a.medium !== s.medium)) return false;
  const subject = findChapter(a.chapterId)?.subject;
  return !subject || filterSubjectsByGroup([subject], s.groupId).length > 0;
};

/** The student's assignments (their class and medium) with their submission, if any. */
export async function studentAssignments(db: Database, user: Student) {
  if (!user.student) return [];
  const list = await db
    .select()
    .from(assignments)
    .where(
      and(
        eq(assignments.standard, user.student.standard),
        or(isNull(assignments.medium), eq(assignments.medium, user.student.medium)),
      ),
    )
    .orderBy(desc(assignments.dueAt), desc(assignments.id));
  const subs = list.length
    ? await db
        .select()
        .from(assignmentSubmissions)
        .where(
          and(
            eq(assignmentSubmissions.userId, user.id),
            inArray(
              assignmentSubmissions.assignmentId,
              list.map((a) => a.id),
            ),
          ),
        )
    : [];
  return list
    .filter((a) => isFor(a, user.student!))
    .map((a) => ({ assignment: a, submission: subs.find((s) => s.assignmentId === a.id) ?? null }));
}

export async function getSubmission(db: Database, assignmentId: number, userId: string): Promise<Submission | null> {
  const [row] = await db
    .select()
    .from(assignmentSubmissions)
    .where(and(eq(assignmentSubmissions.assignmentId, assignmentId), eq(assignmentSubmissions.userId, userId)));
  return row ?? null;
}

/** Hands in once; MCQs are marked here. Returns null when it isn't this student's or was already handed in. */
export async function submitAssignment(
  db: Database,
  user: Student,
  assignmentId: number,
  answers: readonly string[],
): Promise<Submission | null> {
  const a = await getAssignment(db, assignmentId);
  if (!a || !user.student || !isFor(a, user.student)) return null;
  const clean = a.questions.map((q, i) =>
    String(answers[i] ?? "")
      .slice(0, q.kind === "mcq" ? 8 : 5000)
      .trim(),
  );
  const mcqCorrect = a.questions.filter((q, i) => q.kind === "mcq" && clean[i] === q.answer).length;
  const hasShort = a.questions.some((q) => q.kind === "short");
  const [row] = await db
    .insert(assignmentSubmissions)
    .values({ assignmentId, userId: user.id, answers: clean, mcqCorrect, markedAt: hasShort ? null : new Date() })
    .onConflictDoNothing()
    .returning();
  return row ?? null;
}

/** The teacher's marks for the short answers (one per question; ignored for MCQs) and a comment. */
export async function markSubmission(
  db: Database,
  submissionId: number,
  marks: readonly (number | null)[],
  comment: string,
) {
  const [row] = await db
    .select({ sub: assignmentSubmissions, a: assignments })
    .from(assignmentSubmissions)
    .innerJoin(assignments, eq(assignments.id, assignmentSubmissions.assignmentId))
    .where(eq(assignmentSubmissions.id, submissionId));
  if (!row) throw new InputError("not_found");
  const shortMarks = row.a.questions.map((q, i) => {
    if (q.kind !== "short") return null;
    const m = marks[i];
    if (typeof m !== "number" || !Number.isFinite(m) || m < 0 || m > q.marks) throw new InputError("marks");
    return Math.round(m * 2) / 2; // half marks allowed
  });
  await db
    .update(assignmentSubmissions)
    .set({ shortMarks, comment: comment.trim().slice(0, 500) || null, markedAt: new Date() })
    .where(eq(assignmentSubmissions.id, submissionId));
  return row.a.id;
}

export type GradebookCell = { percent: number; pending: boolean; late: boolean } | "missing" | "na";
export type Gradebook = {
  assignments: { id: number; title: string; dueAt: Date; medium: Medium | null }[];
  rows: {
    id: string;
    name: string;
    username: string;
    medium: Medium;
    cells: GradebookCell[];
    average: number | null;
    quizAverage: number | null;
    popQuizAverage: number | null;
  }[];
};

/** Students × assignments for one class, plus each student's average, chapter quiz average and pop quiz average. */
export async function gradebook(db: Database, standard: number): Promise<Gradebook> {
  const [students, list] = await Promise.all([
    listStudents(db, { standard }),
    db
      .select()
      .from(assignments)
      .where(eq(assignments.standard, standard))
      .orderBy(asc(assignments.dueAt), asc(assignments.id)),
  ]);
  const subs = list.length
    ? await db
        .select()
        .from(assignmentSubmissions)
        .where(
          inArray(
            assignmentSubmissions.assignmentId,
            list.map((a) => a.id),
          ),
        )
    : [];
  const ids = students.map((s) => s.id);
  const [quiz, popQuiz] = await Promise.all([quizSummaries(db, ids), popQuizSummaries(db, ids)]);
  return {
    assignments: list.map((a) => ({ id: a.id, title: a.title, dueAt: a.dueAt, medium: a.medium })),
    rows: students.map((s) => {
      const cells = list.map((a): GradebookCell => {
        if (!isFor(a, s)) return "na";
        const sub = subs.find((x) => x.assignmentId === a.id && x.userId === s.id);
        if (!sub) return "missing";
        const score = scoreOf(a.questions, sub);
        return { percent: percent(score), pending: score.pending, late: sub.submittedAt > a.dueAt };
      });
      // A missing assignment counts as 0 once it is past due; one not due yet doesn't count.
      const now = Date.now();
      const counted = cells.flatMap((c, i) =>
        c === "na" ? [] : c === "missing" ? (list[i]!.dueAt.getTime() < now ? [0] : []) : c.pending ? [] : [c.percent],
      );
      const average = counted.length ? Math.round(counted.reduce((n, p) => n + p, 0) / counted.length) : null;
      const popList = popQuiz.get(s.id) ?? [];
      const popCorrect = popList.reduce((n, p) => n + p.correct, 0);
      const popTotal = popList.reduce((n, p) => n + p.total, 0);
      const popQuizAverage = popTotal ? Math.round((100 * popCorrect) / popTotal) : null;
      return {
        id: s.id,
        name: s.displayName,
        username: s.username,
        medium: s.medium,
        cells,
        average,
        quizAverage: quiz.get(s.id)?.average ?? null,
        popQuizAverage,
      };
    }),
  };
}

export async function gradebookXlsx(book: Gradebook, standard: number): Promise<ArrayBuffer> {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(`Class ${standard}`);
  ws.columns = [
    { header: "Name", key: "name", width: 28 },
    { header: "Username", key: "username", width: 18 },
    { header: "Medium", key: "medium", width: 9 },
    ...book.assignments.map((a, i) => ({
      header: `${a.title} (due ${a.dueAt.toISOString().slice(0, 10)})`,
      key: `a${i}`,
      width: 18,
    })),
    { header: "Assignment average %", key: "average", width: 14 },
    { header: "Quiz average %", key: "quiz", width: 12 },
    { header: "Pop quiz average %", key: "popQuiz", width: 16 },
  ];
  ws.getRow(1).font = { bold: true };
  for (const r of book.rows) {
    const row: Record<string, string | number> = {
      name: r.name,
      username: r.username,
      medium: r.medium === "ta" ? "Tamil" : "English",
      average: r.average ?? "",
      quiz: r.quizAverage ?? "",
      popQuiz: r.popQuizAverage ?? "",
    };
    r.cells.forEach((c, i) => {
      row[`a${i}`] =
        c === "na"
          ? ""
          : c === "missing"
            ? "Not handed in"
            : c.pending
              ? "To mark"
              : `${c.percent}%${c.late ? " (late)" : ""}`;
    });
    ws.addRow(row);
  }
  return (await wb.xlsx.writeBuffer()) as ArrayBuffer;
}
