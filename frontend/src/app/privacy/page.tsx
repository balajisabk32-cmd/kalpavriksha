import type { Metadata } from "next";
import { PrivacyView } from "./privacy-view";

export const metadata: Metadata = {
  title: "Privacy notice — Kalpavriksha",
  description: "Privacy notice for parents and students using Kalpavriksha.",
};

export default function PrivacyPage() {
  return <PrivacyView />;
}
