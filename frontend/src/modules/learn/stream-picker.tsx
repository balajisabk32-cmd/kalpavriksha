"use client";

import { useState, useTransition } from "react";
import { chooseStreamAction } from "@/app/m/actions";
import { useLocale } from "@/components/locale-provider";
import { refreshSession } from "@/components/session-user";
import { SENIOR_GROUPS } from "@/lib/curriculum";

const COPY = {
  en: {
    title: (n: number) => `Class ${n}: choose your group`,
    lead: "Pick the group you study in. Your lessons, practice and assignments follow it. Only your teacher can change it later.",
    confirm: "Confirm my group",
    saving: "Saving…",
    error: "Couldn't save. Try again, or ask your teacher to set your group.",
  },
  ta: {
    title: (n: number) => `வகுப்பு ${n}: உங்கள் பாடப்பிரிவைத் தேர்ந்தெடுங்கள்`,
    lead: "நீங்கள் படிக்கும் பிரிவைத் தேர்ந்தெடுங்கள். பாடங்கள், பயிற்சி, ஒப்படைப்புகள் அதன்படி அமையும். பின்னர் உங்கள் ஆசிரியர் மட்டுமே மாற்ற முடியும்.",
    confirm: "என் பிரிவை உறுதிசெய்",
    saving: "சேமிக்கிறது…",
    error: "சேமிக்க முடியவில்லை. மீண்டும் முயலுங்கள், அல்லது உங்கள் ஆசிரியரிடம் பிரிவை அமைக்கச் சொல்லுங்கள்.",
  },
} as const;

/** Shown to a Class 11–12 student whose stream isn't set yet, instead of the subject list. */
export function StreamPicker({ standard }: { standard: number }) {
  const { locale } = useLocale();
  const c = COPY[locale === "ta" ? "ta" : "en"];
  const lang = locale === "ta" ? "ta" : "en";
  const [chosen, setChosen] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [saving, startSaving] = useTransition();

  const save = () =>
    startSaving(async () => {
      if (!chosen) return;
      const res = await chooseStreamAction(chosen).catch(() => ({ ok: false }));
      setFailed(!res.ok);
      // Also on "not changed": the teacher may have set it meanwhile, so load what the server has.
      await refreshSession();
    });

  return (
    <section aria-labelledby="stream-title" className="mx-auto flex w-full max-w-2xl flex-col gap-4">
      <div>
        <h1 id="stream-title" className="font-headline text-2xl font-semibold sm:text-3xl">
          {c.title(standard)}
        </h1>
        <p className="mt-2 text-[15px] text-muted">{c.lead}</p>
      </div>
      <div role="radiogroup" aria-labelledby="stream-title" className="flex flex-col gap-2">
        {SENIOR_GROUPS.map((g) => {
          const on = chosen === g.id;
          return (
            <button
              key={g.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setChosen(g.id)}
              className={`min-h-11 rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet ${
                on ? "border-violet bg-violet/10" : "border-line bg-surface hover:bg-surface-2"
              }`}
            >
              <span className="block font-semibold">{g.name[lang]}</span>
              <span className="mt-0.5 block text-sm text-muted">{g.description[lang]}</span>
            </button>
          );
        })}
      </div>
      {failed && (
        <p role="alert" className="text-sm text-danger">
          {c.error}
        </p>
      )}
      <button
        type="button"
        onClick={save}
        disabled={!chosen || saving}
        className="inline-flex min-h-11 w-fit items-center rounded-xl bg-violet px-5 text-[15px] font-semibold text-white disabled:opacity-50 dark:text-[#120e1f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet"
      >
        {saving ? c.saving : c.confirm}
      </button>
    </section>
  );
}
