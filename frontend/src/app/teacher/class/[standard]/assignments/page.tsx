import { notFound } from "next/navigation";
import { getSubjectsForStandard } from "@/lib/curriculum-data";
import { AssignmentsPage } from "@/modules/staff/assignments";
import { classAssignments } from "@/server/assignments";
import { getDb } from "@/server/db";

export default async function TeacherAssignmentsPage(props: PageProps<"/teacher/class/[standard]/assignments">) {
  const standard = Number((await props.params).standard);
  if (!Number.isInteger(standard) || standard < 4 || standard > 12) notFound();
  const list = await classAssignments(await getDb(), standard);
  const chapters = getSubjectsForStandard(standard).flatMap((s) => s.chapters.map((ch) => ({ id: ch.id, subject: s.name, title: ch.title, n: ch.chapterNumber })));
  return (
    <AssignmentsPage
      standard={standard}
      chapters={chapters}
      list={list.map((a) => ({ id: a.id, title: a.title, chapterId: a.chapterId, medium: a.medium, dueAt: a.dueAt.toISOString(), questions: a.questions.length, submitted: a.submitted, toMark: a.toMark }))}
    />
  );
}
