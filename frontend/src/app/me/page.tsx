import { redirect } from "next/navigation";
import { MyCardScreen } from "@/components/learner-card";
import { getSessionUser, homeFor } from "@/server/auth/current-user";

export const metadata = { title: "My profile — Kalpavriksha", robots: { index: false, follow: false } };

/** The learner card is for students; teachers and admins go to their own area. */
export default async function MyCardPage() {
  const user = await getSessionUser();
  if (user && user.role !== "student") redirect(homeFor(user.role));
  return <MyCardScreen />;
}
