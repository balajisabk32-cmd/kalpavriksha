import { TeacherClassesPage } from "@/modules/staff/staff-and-settings";
import { classTodos } from "@/server/assignments";
import { getDb } from "@/server/db";
import { classCounts } from "@/server/people";

export default async function TeacherPage() {
  const db = await getDb();
  const [counts, todos] = await Promise.all([classCounts(db), classTodos(db)]);
  return <TeacherClassesPage counts={counts} todos={todos} />;
}
