import { gradebook, gradebookXlsx } from "@/server/assignments";
import { getSessionUser } from "@/server/auth/current-user";
import { getDb } from "@/server/db";

/** The class gradebook as an Excel file (teachers and admins only). */
export async function GET(_request: Request, ctx: RouteContext<"/api/teacher/gradebook/[standard]">) {
  const user = await getSessionUser();
  if (user?.role !== "teacher" && user?.role !== "admin") return new Response("Not allowed", { status: 403 });
  const standard = Number((await ctx.params).standard);
  if (!Number.isInteger(standard) || standard < 4 || standard > 12) return new Response("Not found", { status: 404 });
  const file = await gradebookXlsx(await gradebook(await getDb(), standard), standard);
  return new Response(file, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="kalpavriksha-class-${standard}-gradebook-${new Date().toISOString().slice(0, 10)}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
