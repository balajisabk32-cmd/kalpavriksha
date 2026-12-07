import { notFound } from "next/navigation";
import { AssignmentDetail } from "@/modules/staff/assignments";
import { assignmentSubmissionsList, getAssignment, maxMarks, scoreOf } from "@/server/assignments";
import { findChapter } from "@/server/content";
import { getDb } from "@/server/db";

export default async function TeacherAssignmentPage(props: PageProps<"/teacher/assignments/[id]">) {
  const id = Number((await props.params).id);
  if (!Number.isInteger(id)) notFound();
  const db = await getDb();
  const a = await getAssignment(db, id);
  if (!a) notFound();
  const subs = await assignmentSubmissionsList(db, id);
  const found = findChapter(a.chapterId);
  return (
    <AssignmentDetail
      assignment={{ id: a.id, title: a.title, standard: a.standard, dueAt: a.dueAt.toISOString(), questions: a.questions, max: maxMarks(a.questions) }}
      chapter={found ? { id: a.chapterId, subject: found.subject.name, title: found.chapter.title, n: found.chapter.chapterNumber } : null}
      submissions={subs.map(({ sub, name, username }) => ({
        id: sub.id,
        name,
        username,
        answers: sub.answers,
        mcqCorrect: sub.mcqCorrect,
        shortMarks: sub.shortMarks,
        comment: sub.comment,
        submittedAt: sub.submittedAt.toISOString(),
        markedAt: sub.markedAt?.toISOString() ?? null,
        late: sub.submittedAt > a.dueAt,
        got: scoreOf(a.questions, sub).got,
      }))}
    />
  );
}
