import { notFound } from "next/navigation";
import { GradebookPage } from "@/modules/staff/assignments";
import { gradebook } from "@/server/assignments";
import { getDb } from "@/server/db";

export default async function TeacherGradebookPage(props: PageProps<"/teacher/class/[standard]/gradebook">) {
  const standard = Number((await props.params).standard);
  if (!Number.isInteger(standard) || standard < 4 || standard > 12) notFound();
  const book = await gradebook(await getDb(), standard);
  return (
    <GradebookPage
      standard={standard}
      book={{ assignments: book.assignments.map((a) => ({ id: a.id, title: a.title, dueAt: a.dueAt.toISOString() })), rows: book.rows.map(({ id, name, cells, average, quizAverage, popQuizAverage }) => ({ id, name, cells, average, quizAverage, popQuizAverage })) }}
    />
  );
}
