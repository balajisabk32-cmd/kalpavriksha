"use client";

import { Plus, Trash } from "@phosphor-icons/react/ssr";
import { useMemo, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { updateProgress } from "@/components/progress-store";
import type { Locale } from "@/lib/i18n";
import { addExamMarks, examSummaries, localDay, removeExam, type ExamMark, type ExamSummary } from "@/lib/progress";

export type MarkSubject = { readonly id: string; readonly name: string };

const COPY = {
  en: {
    title: "Exam marks",
    hint: "Add your marks after each exam to see how you grow.",
    examLabel: "Exam",
    examPlaceholder: "e.g. Half-yearly",
    presets: ["Quarterly", "Half-yearly", "Annual", "Unit test", "Revision"],
    dateLabel: "Exam date",
    subjectsLabel: "Marks",
    outOf: "out of",
    save: "Save marks",
    needOne: "Enter at least one subject's mark.",
    tooHigh: "A mark is more than its total.",
    trendTitle: "How your marks are growing",
    overall: "Overall",
    bySubject: "By subject",
    improved: "Most improved",
    focus: "Focus next",
    empty: "No exams yet. Add your first exam above.",
    remove: "Remove exam",
    noSubjects: "Your subjects are loading…",
  },
  ta: {
    title: "தேர்வு மதிப்பெண்கள்",
    hint: "ஒவ்வொரு தேர்வுக்குப் பிறகும் மதிப்பெண்களைச் சேர்த்து உன் வளர்ச்சியைப் பார்.",
    examLabel: "தேர்வு",
    examPlaceholder: "எ.கா. அரையாண்டுத் தேர்வு",
    presets: ["காலாண்டு", "அரையாண்டு", "ஆண்டு இறுதி", "அலகுத் தேர்வு", "திருப்புதல்"],
    dateLabel: "தேர்வு தேதி",
    subjectsLabel: "மதிப்பெண்கள்",
    outOf: "இல்",
    save: "மதிப்பெண்களைச் சேமி",
    needOne: "குறைந்தது ஒரு பாடத்தின் மதிப்பெண்ணை உள்ளிடு.",
    tooHigh: "ஒரு மதிப்பெண் மொத்தத்தை விட அதிகமாக உள்ளது.",
    trendTitle: "உன் மதிப்பெண் வளர்ச்சி",
    overall: "மொத்தம்",
    bySubject: "பாட வாரியாக",
    improved: "அதிக முன்னேற்றம்",
    focus: "அடுத்து கவனி",
    empty: "இன்னும் தேர்வு இல்லை. மேலே உன் முதல் தேர்வைச் சேர்.",
    remove: "தேர்வை நீக்கு",
    noSubjects: "உன் பாடங்கள் ஏற்றப்படுகின்றன…",
  },
} satisfies Record<Locale, unknown>;

const pct = (m: ExamMark) => Math.round((m.score / m.max) * 100);

/** Per-subject percentage in each exam, plus the change between its last two exams. */
function subjectRows(exams: readonly ExamSummary[]) {
  const rows = new Map<string, { name: string; byExam: (number | null)[] }>();
  exams.forEach((e, i) => {
    for (const m of e.marks) {
      const row = rows.get(m.subjectId) ?? { name: m.subject, byExam: exams.map(() => null) };
      row.byExam[i] = pct(m);
      rows.set(m.subjectId, row);
    }
  });
  return [...rows.entries()].map(([id, r]) => {
    const seen = r.byExam.filter((v): v is number => v !== null);
    const latest = seen.at(-1) ?? 0;
    const change = seen.length >= 2 ? latest - seen.at(-2)! : 0;
    return { id, ...r, latest, change };
  });
}

function MarksForm({ subjects, c }: { subjects: readonly MarkSubject[]; c: (typeof COPY)[Locale] }) {
  const today = localDay();
  const [exam, setExam] = useState("");
  const [date, setDate] = useState(today);
  const [scores, setScores] = useState<Record<string, string>>({});
  const [maxes, setMaxes] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = exam.trim().slice(0, 40);
    if (!name) return;
    const stamp = Date.now().toString(36);
    const marks: ExamMark[] = [];
    for (const s of subjects) {
      const raw = scores[s.id]?.trim();
      if (!raw) continue;
      const score = Number(raw);
      const max = Number(maxes[s.id] || 100);
      if (!(score >= 0 && max > 0 && max <= 1000)) continue;
      if (score > max) return setError(c.tooHigh);
      marks.push({ id: `${stamp}-${s.id}`, exam: name, subjectId: s.id, subject: s.name, score, max, date: date || today });
    }
    if (marks.length === 0) return setError(c.needOne);
    updateProgress((p) => addExamMarks(p, marks, today));
    setScores({});
    setExam("");
    setError("");
  };

  const input =
    "h-11 rounded-xl border border-line bg-bg/60 px-3 text-[15px] focus:border-violet/60 focus:outline-none";

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted">{c.examLabel}</span>
          <input
            value={exam}
            onChange={(e) => setExam(e.target.value)}
            maxLength={40}
            required
            placeholder={c.examPlaceholder}
            className={input}
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted">{c.dateLabel}</span>
          <input
            type="date"
            value={date}
            max={today}
            onChange={(e) => setDate(e.target.value)}
            className={`${input} [color-scheme:light] dark:[color-scheme:dark]`}
          />
        </label>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {c.presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setExam(p)}
            aria-pressed={exam === p}
            className="rounded-full border border-line px-3 py-1.5 text-[13px] text-muted transition-colors hover:bg-surface-2 aria-pressed:border-violet aria-pressed:bg-violet/10 aria-pressed:text-text"
          >
            {p}
          </button>
        ))}
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted">{c.subjectsLabel}</legend>
        {subjects.length === 0 && <p className="text-[14px] text-muted">{c.noSubjects}</p>}
        {subjects.map((s) => (
          <div key={s.id} className="grid grid-cols-[1fr_4.5rem_auto_4.5rem] items-center gap-2">
            <span className="min-w-0 text-[14px] leading-tight">{s.name}</span>
            <input
              inputMode="decimal"
              aria-label={s.name}
              value={scores[s.id] ?? ""}
              onChange={(e) => setScores((v) => ({ ...v, [s.id]: e.target.value.replace(/[^\d.]/g, "") }))}
              className={`${input} text-center font-mono`}
            />
            <span className="text-[12px] text-muted">{c.outOf}</span>
            <input
              inputMode="numeric"
              aria-label={`${s.name} ${c.outOf}`}
              value={maxes[s.id] ?? "100"}
              onChange={(e) => setMaxes((v) => ({ ...v, [s.id]: e.target.value.replace(/\D/g, "") }))}
              className={`${input} text-center font-mono text-muted`}
            />
          </div>
        ))}
      </fieldset>
      {error && (
        <p role="alert" className="text-[13px] text-danger">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={!exam.trim() || subjects.length === 0}
        className="inline-flex h-12 items-center justify-center gap-2 self-start rounded-xl bg-violet-deep px-5 font-mono text-sm text-violet-ink transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40"
      >
        <Plus size={16} weight="bold" />
        {c.save}
      </button>
    </form>
  );
}

function OverallBars({ exams, label }: { exams: readonly ExamSummary[]; label: string }) {
  const shown = exams.slice(-8);
  const w = 60;
  const gap = 14;
  const width = shown.length * (w + gap) + gap;
  return (
    <figure className="overflow-x-auto">
      <svg
        viewBox={`0 0 ${Math.max(width, 200)} 170`}
        className="h-[170px] min-w-full"
        style={{ width: Math.max(width, 200) }}
        role="img"
        aria-label={`${label}: ${shown.map((e) => `${e.exam} ${e.percent}%`).join(", ")}`}
      >
        {[25, 50, 75, 100].map((t) => (
          <line key={t} x1="0" x2={Math.max(width, 200)} y1={130 - t * 1.1} y2={130 - t * 1.1} stroke="var(--line)" />
        ))}
        {shown.map((e, i) => {
          const x = gap + i * (w + gap);
          const h = e.percent * 1.1;
          const prev = shown[i - 1];
          const delta = prev ? e.percent - prev.percent : 0;
          return (
            <g key={e.key}>
              <rect x={x} y={130 - h} width={w} height={h} rx="8" fill="var(--band, var(--violet))" opacity={i === shown.length - 1 ? 1 : 0.55} />
              <text x={x + w / 2} y={124 - h} textAnchor="middle" className="fill-text font-mono text-[12px]">
                {e.percent}%
              </text>
              {prev && delta !== 0 && (
                <text
                  x={x + w / 2}
                  y={110 - h}
                  textAnchor="middle"
                  className={`font-mono text-[10px] ${delta > 0 ? "fill-[#16a34a]" : "fill-danger"}`}
                >
                  {delta > 0 ? `▲${delta}` : `▼${-delta}`}
                </text>
              )}
              <text x={x + w / 2} y={148} textAnchor="middle" className="fill-muted text-[10.5px]">
                {e.exam.length > 11 ? `${e.exam.slice(0, 10)}…` : e.exam}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export function ExamMarksCard({ marks, subjects }: { marks: readonly ExamMark[]; subjects: readonly MarkSubject[] }) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const exams = useMemo(() => examSummaries(marks), [marks]);
  const rows = useMemo(() => subjectRows(exams), [exams]);
  const dateFmt = new Intl.DateTimeFormat(`${locale}-IN`, { day: "numeric", month: "short", year: "numeric" });
  const improved = rows.filter((r) => r.change > 0).sort((a, b) => b.change - a.change)[0];
  const focus = [...rows].sort((a, b) => a.latest - b.latest)[0];
  const recent = exams.slice(-4);

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgb(24_18_43/0.06)] sm:p-6">
        <div>
          <h2 className="font-headline text-lg font-semibold tracking-[-0.01em] sm:text-xl">{c.title}</h2>
          <p className="mt-1 text-[14px] text-muted">{c.hint}</p>
        </div>
        <MarksForm subjects={subjects} c={c} />
      </div>

      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgb(24_18_43/0.06)] sm:p-6">
        <h2 className="font-headline text-lg font-semibold tracking-[-0.01em] sm:text-xl">{c.trendTitle}</h2>
        {exams.length === 0 ? (
          <p className="text-[14px] text-muted">{c.empty}</p>
        ) : (
          <>
            <OverallBars exams={exams} label={c.overall} />
            {exams.length >= 2 && (improved || focus) && (
              <div className="grid grid-cols-2 gap-2">
                {improved && (
                  <p className="rounded-2xl border border-line bg-surface-2 px-3 py-2 text-[13px] text-muted">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em]">{c.improved}</span>
                    <span className="text-[15px] text-text">{improved.name}</span>{" "}
                    <span className="font-mono text-[#16a34a]">▲{improved.change}</span>
                  </p>
                )}
                {focus && (
                  <p className="rounded-2xl border border-line bg-surface-2 px-3 py-2 text-[13px] text-muted">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.1em]">{c.focus}</span>
                    <span className="text-[15px] text-text">{focus.name}</span>{" "}
                    <span className="font-mono">{focus.latest}%</span>
                  </p>
                )}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <caption className="sr-only">{c.bySubject}</caption>
                <thead>
                  <tr className="text-left font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    <th className="py-1.5 pr-2 font-normal">{c.bySubject}</th>
                    {recent.map((e) => (
                      <th key={e.key} className="px-1.5 py-1.5 text-right font-normal">
                        {e.exam}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td className="py-2 pr-2">{r.name}</td>
                      {r.byExam.slice(-4).map((v, i) => (
                        <td key={i} className="px-1.5 py-2 text-right font-mono">
                          {v === null ? "–" : `${v}%`}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="flex flex-col divide-y divide-line border-t border-line">
              {[...exams].reverse().map((e) => (
                <li key={e.key} className="flex items-center gap-3 py-2.5">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px]">{e.exam}</span>
                    <span className="block font-mono text-[11.5px] text-muted">
                      {dateFmt.format(new Date(`${e.date}T12:00:00`))} · {e.marks.length} · {e.percent}%
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => updateProgress((p) => removeExam(p, e.exam, e.date))}
                    aria-label={`${c.remove}: ${e.exam}`}
                    className="grid size-10 place-items-center rounded-xl text-muted transition-all hover:bg-danger/10 hover:text-danger"
                  >
                    <Trash size={16} />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
