import type { Metadata } from "next";
import { StudentAssignments } from "@/modules/assignments/student-assignments";
import { isPastDue, percent, scoreOf, studentAssignments } from "@/server/assignments";
import { requireUser } from "@/server/auth/current-user";
import { findChapter } from "@/server/content";
import { getDb } from "@/server/db";

export const metadata: Metadata = { title: "Assignments — Kalpavriksha", robots: { index: false, follow: false } };

export default async function AssignmentsPage() {
  const me = await requireUser(["student"], "/assignments");
  const list = await studentAssignments(await getDb(), me);
  return (
    <StudentAssignments
      list={list.map(({ assignment: a, submission: s }) => {
        const score = s ? scoreOf(a.questions, s) : null;
        return {
          id: a.id,
          title: a.title,
          chapter: chapterOf(a.chapterId),
          dueAt: a.dueAt.toISOString(),
          overdue: isPastDue(a),
          submitted: !!s,
          late: !!s && s.submittedAt > a.dueAt,
          score: score && !score.pending ? { got: score.got, max: score.max, percent: percent(score) } : null,
          comment: s?.comment ?? null,
        };
      })}
    />
  );
}

function chapterOf(id: string) {
  const f = findChapter(id);
  return f ? { subject: f.subject.name, title: f.chapter.title, n: f.chapter.chapterNumber } : null;
}
