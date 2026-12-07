import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnswerAssignment } from "@/modules/assignments/student-assignments";
import { getAssignment, getSubmission, isFor, isPastDue, scoreOf } from "@/server/assignments";
import { requireUser } from "@/server/auth/current-user";
import { findChapter } from "@/server/content";
import { getDb } from "@/server/db";

export const metadata: Metadata = { title: "Assignment — Kalpavriksha", robots: { index: false, follow: false } };

export default async function AssignmentPage(props: PageProps<"/assignments/[id]">) {
  const me = await requireUser(["student"], "/assignments");
  const id = Number((await props.params).id);
  const db = await getDb();
  const a = Number.isInteger(id) ? await getAssignment(db, id) : null;
  if (!a || !me.student || !isFor(a, me.student)) notFound();
  const sub = await getSubmission(db, id, me.id);
  // Correct answers stay on the server until this student handed in and the due date passed (so they can't be passed round).
  const overdue = isPastDue(a);
  const reveal = !!sub && overdue;
  const score = sub ? scoreOf(a.questions, sub) : null;
  return (
    <AnswerAssignment
      a={{
        id: a.id,
        title: a.title,
        chapter: chapterOf(a.chapterId),
        dueAt: a.dueAt.toISOString(),
        overdue,
        questions: a.questions.map((q) => (q.kind === "mcq" ? { kind: q.kind, q: q.q, options: q.options, answer: reveal ? q.answer : null } : { kind: q.kind, q: q.q, marks: q.marks })),
      }}
      mine={sub ? { answers: sub.answers, shortMarks: sub.shortMarks, comment: sub.comment, late: sub.submittedAt > a.dueAt, score: score && !score.pending ? { got: score.got, max: score.max } : null } : null}
    />
  );
}

function chapterOf(id: string) {
  const f = findChapter(id);
  return f ? { subject: f.subject.name, title: f.chapter.title, n: f.chapter.chapterNumber } : null;
}
