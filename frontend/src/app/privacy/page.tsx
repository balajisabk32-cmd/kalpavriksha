import type { Metadata } from "next";
import { PrivacyView } from "./privacy-view";

export const metadata: Metadata = {
  title: "Privacy notice for parents — Kalpavriksha Seva Trust",
  description: "What Kalpavriksha collects about students (only name, class and medium), who can see their marks, and how parents can ask for deletion under the DPDP Act.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
