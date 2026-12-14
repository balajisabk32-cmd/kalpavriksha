"use client";

import { useLocale } from "@/components/locale-provider";
import { AREAS, badges, localDay, type ExamSummary, type Progress } from "@/lib/progress";
import { AREA_INFO, BADGE_INFO } from "./content";

const COPY = {
  en: {
    title: "Learner card",
    cls: "Class",
    id: "Student ID",
    printed: "Printed",
    marks: "Exam marks",
    subject: "Subject",
    total: "Overall",
    activities: "Activities logged",
    lessons: "Lessons completed",
    badges: "Badges earned",
    none: "None yet",
    org: "Kalpavriksha Seva Trust",
  },
  ta: {
    title: "கற்றல் அட்டை",
    cls: "வகுப்பு",
    id: "மாணவர் எண்",
    printed: "அச்சிட்ட நாள்",
    marks: "தேர்வு மதிப்பெண்கள்",
    subject: "பாடம்",
    total: "மொத்தம்",
    activities: "பதிந்த செயல்பாடுகள்",
    lessons: "முடித்த பாடங்கள்",
    badges: "பெற்ற பதக்கங்கள்",
    none: "இன்னும் இல்லை",
    org: "கல்பவிருட்ச சேவா அறக்கட்டளை",
  },
} as const;

/** Print-only summary for parents. Hidden on screen; globals.css shows only this when printing. */
export function LearnerCardPrint({ progress, exams }: { progress: Progress; exams: readonly ExamSummary[] }) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const today = localDay();
  const shown = exams.slice(-6);
  const subjects = new Map<string, string>();
  for (const e of shown) for (const m of e.marks) subjects.set(m.subjectId, m.subject);
  const earned = badges(progress, today).filter((b) => b.earned);
  const cell = "border border-black/30 px-2 py-1";

  return (
    <article data-print-card className="hidden text-black print:block">
      <header className="flex items-end justify-between border-b-2 border-black pb-2">
        <div>
          <p className="text-[12px] uppercase tracking-[0.12em]">{c.org}</p>
          <h1 className="text-2xl font-semibold">{c.title}</h1>
        </div>
        <p className="text-right text-[12px]">
          {c.printed}: {today}
        </p>
      </header>
      {progress.profile && (
        <p className="mt-3 text-[14px]">
          <strong className="text-lg">{progress.profile.name}</strong> · {c.cls} {progress.profile.grade} · {c.id}{" "}
          {progress.profile.studentId}
        </p>
      )}

      <h2 className="mt-5 text-lg font-semibold">{c.marks}</h2>
      {shown.length === 0 ? (
        <p className="text-[13px]">{c.none}</p>
      ) : (
        <table className="mt-2 w-full border-collapse text-[13px]">
          <thead>
            <tr>
              <th className={`${cell} text-left`}>{c.subject}</th>
              {shown.map((e) => (
                <th key={e.key} className={`${cell} text-right`}>
                  {e.exam}
                  <span className="block text-[10px] font-normal">{e.date}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...subjects].map(([id, name]) => (
              <tr key={id}>
                <td className={cell}>{name}</td>
                {shown.map((e) => {
                  const m = e.marks.find((x) => x.subjectId === id);
                  return (
                    <td key={e.key} className={`${cell} text-right`}>
                      {m ? `${m.score}/${m.max}` : "–"}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="font-semibold">
              <td className={cell}>{c.total}</td>
              {shown.map((e) => (
                <td key={e.key} className={`${cell} text-right`}>
                  {e.percent}%
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      )}

      <div className="mt-5 grid grid-cols-2 gap-6 text-[13px]">
        <section>
          <h2 className="text-lg font-semibold">{c.activities}</h2>
          <ul className="mt-1">
            {AREAS.map((a) => (
              <li key={a} className="flex justify-between border-b border-black/20 py-1">
                <span>{AREA_INFO[a].name[locale]}</span>
                <span>{progress.activities.filter((x) => x.area === a).length}</span>
              </li>
            ))}
            <li className="flex justify-between py-1 font-semibold">
              <span>{c.lessons}</span>
              <span>{progress.lessonsDone.length}</span>
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-semibold">{c.badges}</h2>
          <p className="mt-1">{earned.length ? earned.map((b) => BADGE_INFO[b.id].name[locale]).join(", ") : c.none}</p>
        </section>
      </div>
    </article>
  );
}
