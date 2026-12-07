import { notFound } from "next/navigation";
import { TeacherClassStudentsPage } from "@/modules/staff/staff-and-settings";
import { findChapter } from "@/server/content";
import { getDb } from "@/server/db";
import { listStudents } from "@/server/people";
import { popQuizSummaries } from "@/server/pop-quiz";
import { quizSummaries } from "@/server/quiz";
import { toListItem } from "@/server/serialize";

export default async function TeacherClassPage(props: PageProps<"/teacher/class/[standard]">) {
  const standard = Number((await props.params).standard);
  if (!Number.isInteger(standard) || standard < 4 || standard > 12) notFound();
  const db = await getDb();
  const students = await listStudents(db, { standard });
  const ids = students.map((s) => s.id);
  const [quiz, pop] = await Promise.all([quizSummaries(db, ids), popQuizSummaries(db, ids)]);
  return (
    <TeacherClassStudentsPage
      standard={standard}
      students={students.map((s) => ({
        ...toListItem(s),
        quiz: quiz.get(s.id) ?? null,
        popQuiz: (pop.get(s.id) ?? []).map((p) => {
          const ch = findChapter(p.chapterId)?.chapter;
          return {
            chapterId: p.chapterId,
            title: ch ? ch.title : { en: p.chapterId, ta: p.chapterId },
            correct: p.correct,
            total: p.total,
          };
        }),
      }))}
    />
  );
}
