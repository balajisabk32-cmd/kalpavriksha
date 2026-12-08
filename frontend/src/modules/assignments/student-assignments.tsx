"use client";

import { PracticeMarkdown } from "@/modules/practice/practice-markdown";
import { ArrowLeft, CheckCircle, Clock } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useActionState, type ReactNode } from "react";
import { submitAssignmentAction, type SubmitState } from "@/app/assignments/actions";
import { useLocale } from "@/components/locale-provider";
import { ModuleShell } from "@/components/module-shell";
import type { LocalizedText } from "@/lib/i18n";
import { getModule } from "@/modules/registry";

type Chapter = { subject: LocalizedText; title: LocalizedText; n: number } | null;

export const COPY = {
  en: {
    title: "Assignments and marks",
    lead: "Work your teacher set for your class, and your marks.",
    todo: "To do",
    done: "My marks",
    none: "Nothing to do right now.",
    noneDone: "No marks yet.",
    due: (d: string) => `Due ${d}`,
    overdue: "Past due date. You can still hand it in; it will show as late.",
    late: "Handed in late",
    waiting: "Handed in. Waiting for your teacher to mark it.",
    score: (got: number, max: number) => `${got} / ${max}`,
    comment: "Teacher's comment",
    back: "All assignments",
    marks: (m: number) => `${m} ${m === 1 ? "mark" : "marks"}`,
    yourAnswer: "Your answer",
    right: "Correct answer",
    answersLater: "Correct answers show here after the due date.",
    noAnswer: "(no answer)",
    submit: "Hand in",
    confirm: "Hand in now? You can't change your answers afterwards.",
    already: "You already handed this in.",
    server: "Something went wrong. Try again.",
    gotMarks: (got: number, max: number) => `${got} of ${max} marks`,
  },
  ta: {
    title: "ஒப்படைப்புகளும் மதிப்பெண்களும்",
    lead: "உங்கள் வகுப்புக்கு ஆசிரியர் தந்த பணிகளும் உங்கள் மதிப்பெண்களும்.",
    todo: "செய்ய வேண்டியவை",
    done: "என் மதிப்பெண்கள்",
    none: "இப்போது செய்ய எதுவும் இல்லை.",
    noneDone: "இன்னும் மதிப்பெண்கள் இல்லை.",
    due: (d: string) => `கடைசி நாள் ${d}`,
    overdue: "கடைசி நாள் கடந்துவிட்டது. இப்போதும் சமர்ப்பிக்கலாம்; தாமதம் எனக் காட்டப்படும்.",
    late: "தாமதமாகச் சமர்ப்பிக்கப்பட்டது",
    waiting: "சமர்ப்பிக்கப்பட்டது. ஆசிரியர் திருத்தக் காத்திருக்கிறது.",
    score: (got: number, max: number) => `${got} / ${max}`,
    comment: "ஆசிரியர் குறிப்பு",
    back: "எல்லா ஒப்படைப்புகளும்",
    marks: (m: number) => `${m} மதிப்பெண்`,
    yourAnswer: "உங்கள் விடை",
    right: "சரியான விடை",
    answersLater: "கடைசி நாளுக்குப் பிறகு சரியான விடைகள் இங்கே தெரியும்.",
    noAnswer: "(விடை இல்லை)",
    submit: "சமர்ப்பி",
    confirm: "இப்போது சமர்ப்பிக்கவா? பிறகு விடைகளை மாற்ற முடியாது.",
    already: "இதை ஏற்கெனவே சமர்ப்பித்துவிட்டீர்கள்.",
    server: "ஏதோ தவறு நடந்தது. மீண்டும் முயலுங்கள்.",
    gotMarks: (got: number, max: number) => `${max}-க்கு ${got} மதிப்பெண்`,
  },
};

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet";
const CARD = "rounded-2xl border border-line bg-surface/85 p-4 sm:p-5";

function useCopy() {
  const { locale } = useLocale();
  return { c: COPY[locale], locale };
}

const day = (iso: string, locale: string) => new Intl.DateTimeFormat(locale === "ta" ? "ta-IN" : "en-IN", { dateStyle: "medium" }).format(new Date(iso));

function Frame({ children }: { children: ReactNode }) {
  return <ModuleShell module={getModule("learn")!}>{() => <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-1 pb-16 pt-6">{children}</div>}</ModuleShell>;
}

function ChapterLine({ chapter }: { chapter: Chapter }) {
  const { locale } = useCopy();
  if (!chapter) return null;
  return (
    <p className="text-sm text-muted">
      {chapter.subject[locale]} · {chapter.n}. {chapter.title[locale]}
    </p>
  );
}

type ListItem = { id: number; title: string; chapter: Chapter; dueAt: string; overdue: boolean; submitted: boolean; late: boolean; score: { got: number; max: number; percent: number } | null; comment: string | null };

export function StudentAssignments({ list }: { list: readonly ListItem[] }) {
  const { c, locale } = useCopy();
  const todo = list.filter((a) => !a.submitted).reverse(); // soonest due first
  const done = list.filter((a) => a.submitted);
  return (
    <Frame>
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{c.title}</h1>
        <p className="mt-1 text-sm text-muted">{c.lead}</p>
      </div>
      <section aria-labelledby="todo" className="flex flex-col gap-3">
        <h2 id="todo" className="font-display text-lg font-semibold">{c.todo}</h2>
        {todo.length === 0 && <p className="text-sm text-muted">{c.none}</p>}
        {todo.map((a) => (
          <Link key={a.id} href={`/assignments/${a.id}`} className={`${CARD} block transition-colors hover:bg-surface-2 ${FOCUS}`}>
            <p className="font-semibold">{a.title}</p>
            <ChapterLine chapter={a.chapter} />
            <p className={`mt-1 flex items-center gap-1.5 text-sm ${a.overdue ? "text-danger" : ""}`}>
              <Clock size={16} aria-hidden /> {c.due(day(a.dueAt, locale))}
            </p>
          </Link>
        ))}
      </section>
      <section aria-labelledby="done" className="flex flex-col gap-3">
        <h2 id="done" className="font-display text-lg font-semibold">{c.done}</h2>
        {done.length === 0 && <p className="text-sm text-muted">{c.noneDone}</p>}
        {done.map((a) => (
          <Link key={a.id} href={`/assignments/${a.id}`} className={`${CARD} flex items-start justify-between gap-4 transition-colors hover:bg-surface-2 ${FOCUS}`}>
            <div className="min-w-0">
              <p className="font-semibold">{a.title}</p>
              <ChapterLine chapter={a.chapter} />
              {a.late && <p className="text-sm text-amber">{c.late}</p>}
              {a.comment && (
                <p className="mt-1 text-sm">
                  <span className="text-muted">{c.comment}: </span>
                  {a.comment}
                </p>
              )}
            </div>
            <p className="shrink-0 text-right font-display text-xl font-bold">{a.score ? `${a.score.percent}%` : <span className="text-sm font-normal text-muted">{c.waiting}</span>}</p>
          </Link>
        ))}
      </section>
    </Frame>
  );
}

type Question = { kind: "mcq"; q: string; options: readonly { key: string; text: string }[]; answer: string | null } | { kind: "short"; q: string; marks: number };
type Mine = { answers: string[]; shortMarks: (number | null)[] | null; comment: string | null; late: boolean; score: { got: number; max: number } | null };

export function AnswerAssignment({ a, mine }: { a: { id: number; title: string; chapter: Chapter; dueAt: string; overdue: boolean; questions: readonly Question[] }; mine: Mine | null }) {
  const { c, locale } = useCopy();
  const [state, action, pending] = useActionState<SubmitState, FormData>(submitAssignmentAction, {});
  return (
    <Frame>
      <Link href="/assignments" className={`inline-flex min-h-11 w-fit items-center gap-2 rounded-xl px-2 text-sm font-medium text-muted hover:bg-surface-2 hover:text-text ${FOCUS}`}>
        <ArrowLeft size={18} aria-hidden /> {c.back}
      </Link>
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{a.title}</h1>
        <ChapterLine chapter={a.chapter} />
        <p className="mt-1 text-sm">{c.due(day(a.dueAt, locale))}</p>
      </div>

      {mine ? (
        <>
          <div className={`${CARD} flex flex-col gap-1`}>
            <p className="flex items-center gap-2 font-semibold">
              <CheckCircle size={20} weight="fill" className="text-success" aria-hidden />
              {mine.score ? c.gotMarks(mine.score.got, mine.score.max) : c.waiting}
            </p>
            {mine.late && <p className="text-sm text-amber">{c.late}</p>}
            {mine.comment && (
              <p className="text-sm">
                <span className="text-muted">{c.comment}: </span>
                {mine.comment}
              </p>
            )}
            {a.questions.some((q) => q.kind === "mcq" && q.answer === null) && <p className="text-sm text-muted">{c.answersLater}</p>}
          </div>
          <ol className="flex flex-col gap-3">
            {a.questions.map((q, i) => (
              <li key={i} className={CARD}>
                <p className="whitespace-pre-line font-medium">
                  {i + 1}. <PracticeMarkdown inline text={q.q} />
                </p>
                {q.kind === "mcq" ? (
                  <p className={`mt-2 text-sm ${q.answer === null ? "" : mine.answers[i] === q.answer ? "text-success" : "text-danger"}`}>
                    {c.yourAnswer}: {q.options.find((o) => o.key === mine.answers[i])?.text ?? c.noAnswer}
                    {q.answer !== null && mine.answers[i] !== q.answer && ` · ${c.right}: ${q.options.find((o) => o.key === q.answer)?.text ?? ""}`}
                  </p>
                ) : (
                  <>
                    <p className="mt-2 whitespace-pre-line rounded-lg bg-surface-2 p-2 text-sm">{mine.answers[i] || c.noAnswer}</p>
                    <p className="mt-1 text-sm text-muted">{mine.shortMarks?.[i] != null ? c.score(mine.shortMarks[i]!, q.marks) : c.marks(q.marks)}</p>
                  </>
                )}
              </li>
            ))}
          </ol>
        </>
      ) : (
        <form
          action={action}
          onSubmit={(e) => {
            if (!confirm(c.confirm)) e.preventDefault();
          }}
          className="flex flex-col gap-3"
        >
          <input type="hidden" name="id" value={a.id} />
          {a.overdue && <p className="rounded-xl border border-amber/40 bg-amber/10 p-3 text-sm">{c.overdue}</p>}
          <ol className="flex flex-col gap-3">
            {a.questions.map((q, i) => (
              <li key={i} className={CARD}>
                {q.kind === "mcq" ? (
                  <fieldset>
                    <legend className="whitespace-pre-line font-medium">
                      {i + 1}. <PracticeMarkdown inline text={q.q} />
                    </legend>
                    <div className="mt-2 flex flex-col gap-1">
                      {q.options.map((o) => (
                        <label key={o.key} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line px-3 text-sm has-[:checked]:border-violet has-[:checked]:bg-violet/[0.08]">
                          <input type="radio" name={`q${i}`} value={o.key} className="accent-violet" />
                          <span>
                            ({o.key}) <PracticeMarkdown inline text={o.text} />
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ) : (
                  <label className="flex flex-col gap-2">
                    <span className="whitespace-pre-line font-medium">
                      {i + 1}. <PracticeMarkdown inline text={q.q} /> <span className="text-sm font-normal text-muted">({c.marks(q.marks)})</span>
                    </span>
                    <textarea name={`q${i}`} rows={4} maxLength={5000} className={`rounded-xl border border-line bg-bg p-3 text-sm ${FOCUS}`} />
                  </label>
                )}
              </li>
            ))}
          </ol>
          {state.error && (
            <p role="alert" className="text-sm text-danger">
              {c[state.error]}
            </p>
          )}
          <button type="submit" disabled={pending} className={`min-h-12 w-fit rounded-xl bg-violet px-6 text-[15px] font-semibold text-white transition-colors hover:bg-violet/90 disabled:opacity-60 dark:text-[#120e1f] ${FOCUS}`}>
            {c.submit}
          </button>
        </form>
      )}
    </Frame>
  );
}
