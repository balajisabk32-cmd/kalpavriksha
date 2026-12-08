"use client";

import { PracticeMarkdown } from "@/modules/practice/practice-markdown";
import { ClipboardText, DownloadSimple, Table } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useActionState } from "react";
import { createAssignmentAction, deleteAssignmentAction, markAction, type AssignState } from "@/app/teacher/actions";
import { useLocale } from "@/components/locale-provider";
import type { LocalizedText } from "@/lib/i18n";
import type { AssignmentQuestion, Medium } from "@/server/db/schema";
import { BTN_DANGER, BTN_PRIMARY, BTN_SECONDARY, Card, ErrorNote, Field, FOCUS, INPUT, PageHeader, SavedNote, useStaffCopy } from "./ui";

export type ChapterChoice = { id: string; subject: LocalizedText; title: LocalizedText; n: number };
export type AssignmentRow = { id: number; title: string; chapterId: string; medium: Medium | null; dueAt: string; questions: number; submitted: number; toMark: number };

const day = (iso: string, locale: string) => new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", { dateStyle: "medium" }).format(new Date(iso));

function BackTo({ standard }: { standard: number }) {
  const c = useStaffCopy();
  return (
    <Link href={`/teacher/class/${standard}`} className={`inline-flex min-h-11 w-fit items-center gap-2 rounded-lg text-sm text-muted hover:text-text ${FOCUS}`}>
      ← {c.assign.back(standard)}
    </Link>
  );
}

/** Links on the teacher's class page. */
export function ClassLinks({ standard }: { standard: number }) {
  const c = useStaffCopy();
  return (
    <>
      <Link href={`/teacher/class/${standard}/assignments`} className={BTN_SECONDARY}>
        <ClipboardText size={18} aria-hidden />
        {c.assign.title}
      </Link>
      <Link href={`/teacher/class/${standard}/gradebook`} className={BTN_SECONDARY}>
        <Table size={18} aria-hidden />
        {c.assign.gradebook}
      </Link>
    </>
  );
}

export function AssignmentsPage({ standard, chapters, list }: { standard: number; chapters: readonly ChapterChoice[]; list: readonly AssignmentRow[] }) {
  const c = useStaffCopy();
  const { locale } = useLocale();
  const [state, action, pending] = useActionState<AssignState, FormData>(createAssignmentAction, {});
  const chapterName = (id: string) => {
    const ch = chapters.find((x) => x.id === id);
    return ch ? `${ch.subject[locale]} · ${ch.n}. ${ch.title[locale]}` : id;
  };
  return (
    <>
      <BackTo standard={standard} />
      <PageHeader title={c.assign.inClass(standard)} />
      <Card title={c.assign.new}>
        {/* key: a fresh, empty form after each create */}
        <form key={state.ok ? list.length : "form"} action={action} className="grid gap-4 sm:grid-cols-2">
          <input type="hidden" name="standard" value={standard} />
          <Field label={c.assign.name}>{(p) => <input {...p} name="title" required maxLength={120} className={INPUT} />}</Field>
          <Field label={c.assign.due}>{(p) => <input {...p} name="due" type="date" required className={INPUT} />}</Field>
          <Field label={c.assign.chapter}>
            {(p) => (
              <select {...p} name="chapter" required className={INPUT}>
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.subject[locale]} · {ch.n}. {ch.title[locale]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label={c.form.medium}>
            {(p) => (
              <select {...p} name="medium" className={INPUT}>
                <option value="en">{c.medium.en}</option>
                <option value="ta">{c.medium.ta}</option>
              </select>
            )}
          </Field>
          <Field label={c.assign.mcqs} hint={c.assign.mcqsHint}>{(p) => <input {...p} name="mcqs" type="number" min={0} max={20} defaultValue={10} className={INPUT} />}</Field>
          <Field label={c.assign.shortMarks}>{(p) => <input {...p} name="shortMarks" type="number" min={1} max={20} defaultValue={2} className={INPUT} />}</Field>
          <div className="sm:col-span-2">
            <Field label={c.assign.short} optional>{(p) => <textarea {...p} name="short" rows={4} className={`${INPUT} min-h-28 py-2`} />}</Field>
          </div>
          <div className="flex flex-col gap-3 sm:col-span-2">
            <ErrorNote code={state.error} />
            <button type="submit" disabled={pending} className={`${BTN_PRIMARY} w-fit`}>
              {c.assign.create}
            </button>
          </div>
        </form>
      </Card>
      <Card title={c.assign.title}>
        {list.length === 0 ? (
          <p className="text-sm text-muted">{c.assign.none}</p>
        ) : (
          <ul className="divide-y divide-line">
            {list.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-semibold">{a.title}</p>
                  <p className="text-sm text-muted">
                    {chapterName(a.chapterId)}
                    {a.medium ? ` · ${c.medium[a.medium]}` : ""} · {c.assign.dueOn(day(a.dueAt, locale))} · {c.assign.questions(a.questions)}
                  </p>
                  <p className="text-sm">
                    {c.assign.handedIn(a.submitted)}
                    {a.toMark > 0 && <span className="ml-2 font-semibold text-amber">{c.assign.toMark(a.toMark)}</span>}
                  </p>
                </div>
                <Link href={`/teacher/assignments/${a.id}`} className={BTN_SECONDARY}>
                  {c.assign.open}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

export type SubmissionView = { id: number; name: string; username: string; answers: string[]; mcqCorrect: number; shortMarks: (number | null)[] | null; comment: string | null; submittedAt: string; markedAt: string | null; late: boolean; got: number };

export function AssignmentDetail({
  assignment,
  chapter,
  submissions,
}: {
  assignment: { id: number; title: string; standard: number; dueAt: string; questions: readonly AssignmentQuestion[]; max: number };
  chapter: ChapterChoice | null;
  submissions: readonly SubmissionView[];
}) {
  const c = useStaffCopy();
  const { locale } = useLocale();
  const hasShort = assignment.questions.some((q) => q.kind === "short");
  return (
    <>
      <Link href={`/teacher/class/${assignment.standard}/assignments`} className={`inline-flex min-h-11 w-fit items-center gap-2 rounded-lg text-sm text-muted hover:text-text ${FOCUS}`}>
        ← {c.assign.inClass(assignment.standard)}
      </Link>
      <PageHeader
        title={assignment.title}
        lead={`${chapter ? `${chapter.subject[locale]} · ${chapter.n}. ${chapter.title[locale]}` : ""} · ${c.assign.dueOn(day(assignment.dueAt, locale))} · ${c.assign.questions(assignment.questions.length)}`}
        actions={
          <form
            action={deleteAssignmentAction}
            onSubmit={(e) => {
              if (!confirm(c.assign.removeConfirm)) e.preventDefault();
            }}
          >
            <input type="hidden" name="id" value={assignment.id} />
            <input type="hidden" name="standard" value={assignment.standard} />
            <button type="submit" className={BTN_DANGER}>
              {c.assign.remove}
            </button>
          </form>
        }
      />
      {submissions.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">{c.assign.nobody}</p>
        </Card>
      ) : (
        submissions.map((s) => (
          <Card key={s.id} title={s.name} lead={`@${s.username} · ${hasShort && !s.markedAt ? c.assign.waiting : `${c.assign.score}: ${s.got} / ${assignment.max}`}${s.late ? ` · ${c.assign.late}` : ""}`}>
            <Marking s={s} questions={assignment.questions} hasShort={hasShort} />
          </Card>
        ))
      )}
    </>
  );
}

function Marking({ s, questions, hasShort }: { s: SubmissionView; questions: readonly AssignmentQuestion[]; hasShort: boolean }) {
  const c = useStaffCopy();
  const [state, action, pending] = useActionState<AssignState, FormData>(markAction, {});
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="submission" value={s.id} />
      <ol className="flex flex-col gap-3">
        {questions.map((q, i) => (
          <li key={i} className="rounded-xl border border-line p-3 text-sm">
            <p className="whitespace-pre-line font-medium">
              {i + 1}. <PracticeMarkdown inline text={q.q} />
            </p>
            {q.kind === "mcq" ? (
              <>
                <input type="hidden" name="mark" value="" />
                <p className={`mt-1 ${s.answers[i] === q.answer ? "text-success" : "text-danger"}`}>
                  {c.assign.answer}: {q.options.find((o) => o.key === s.answers[i])?.text ?? c.assign.noAnswer}
                  {s.answers[i] !== q.answer && ` · ${c.assign.right}: ${q.options.find((o) => o.key === q.answer)?.text ?? q.answer}`}
                </p>
              </>
            ) : (
              <>
                <p className="mt-1 whitespace-pre-line rounded-lg bg-surface-2 p-2">{s.answers[i] || c.assign.noAnswer}</p>
                <label className="mt-2 flex items-center gap-2">
                  {c.assign.marksOutOf(q.marks)}
                  <input name="mark" type="number" required min={0} max={q.marks} step={0.5} defaultValue={s.shortMarks?.[i] ?? ""} className={`${INPUT} w-24`} />
                </label>
              </>
            )}
          </li>
        ))}
      </ol>
      {hasShort && (
        <>
          <Field label={c.assign.comment} optional>{(p) => <input {...p} name="comment" maxLength={500} defaultValue={s.comment ?? ""} className={INPUT} />}</Field>
          <ErrorNote code={state.error} />
          <div className="flex items-center gap-3">
            <button type="submit" disabled={pending} className={`${BTN_PRIMARY} w-fit`}>
              {c.assign.save}
            </button>
            <SavedNote show={!!state.ok && !pending} />
          </div>
        </>
      )}
    </form>
  );
}

export type GradebookView = {
  assignments: { id: number; title: string; dueAt: string }[];
  rows: { id: string; name: string; cells: ({ percent: number; pending: boolean; late: boolean } | "missing" | "na")[]; average: number | null; quizAverage: number | null; popQuizAverage: number | null }[];
};

export function GradebookPage({ standard, book }: { standard: number; book: GradebookView }) {
  const c = useStaffCopy();
  const { locale } = useLocale();
  const th = "border-b border-line px-3 py-2 text-left font-semibold";
  const td = "border-b border-line px-3 py-2";
  return (
    <>
      <BackTo standard={standard} />
      <PageHeader
        title={c.assign.gradebookFor(standard)}
        actions={
          <a href={`/api/teacher/gradebook/${standard}`} className={BTN_SECONDARY}>
            <DownloadSimple size={18} aria-hidden />
            {c.assign.exportXlsx}
          </a>
        }
      />
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface/80">
        <table className="w-full min-w-max text-sm">
          <thead>
            <tr>
              <th scope="col" className={th}>{c.assign.student}</th>
              {book.assignments.map((a) => (
                <th key={a.id} scope="col" className={th}>
                  <Link href={`/teacher/assignments/${a.id}`} className="hover:underline">{a.title}</Link>
                  <span className="block text-xs font-normal text-muted">{day(a.dueAt, locale)}</span>
                </th>
              ))}
              <th scope="col" className={th}>{c.assign.average}</th>
              <th scope="col" className={th}>{c.assign.quizAverage}</th>
              <th scope="col" className={th}>{c.assign.popQuizAverage}</th>
            </tr>
          </thead>
          <tbody>
            {book.rows.map((r) => (
              <tr key={r.id}>
                <th scope="row" className={`${td} text-left font-medium`}>{r.name}</th>
                {r.cells.map((cell, i) => (
                  <td key={i} className={td}>
                    {cell === "na" ? <span className="text-muted" title={c.assign.na}>—</span> : cell === "missing" ? <span className="text-muted">{c.assign.missing}</span> : cell.pending ? <span className="text-amber">{c.assign.waiting}</span> : `${cell.percent}%${cell.late ? ` · ${c.assign.late}` : ""}`}
                  </td>
                ))}
                <td className={`${td} font-semibold`}>{r.average === null ? "—" : `${r.average}%`}</td>
                <td className={td}>{r.quizAverage === null ? "—" : `${r.quizAverage}%`}</td>
                <td className={td}>{r.popQuizAverage === null ? "—" : `${r.popQuizAverage}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
