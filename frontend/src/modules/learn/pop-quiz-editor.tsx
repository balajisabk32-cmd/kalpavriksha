"use client";

import { CheckCircle, PencilSimple, Plus, Question, Trash, X } from "@phosphor-icons/react/ssr";
import { useCallback, useEffect, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { PracticeMarkdown } from "@/modules/practice/practice-markdown";

type Medium = "en" | "ta";
export type EditorVideo = { id: number; title: string; kind: "lesson" | "qa"; youtubeId: string | null; playlistId: string | null };
type PopOption = { key: string; text: string };
type PopQuestion = {
  id: number;
  videoId: number;
  chapterId: string;
  atSeconds: number;
  question: string;
  options: PopOption[];
  answer: string;
  explanation: string;
  sourceSetId: number | null;
  sourceItem: number | null;
};
type BankQuestion = {
  setId: number;
  item: number;
  q: string;
  options: PopOption[];
  answer: string;
  explanation: string;
};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export const COPY = {
  en: {
    heading: "Pop quizzes in videos",
    lead: "Pause a video at a timestamp and ask a quick question. Teachers and admins can add, edit, or remove questions here.",
    loading: "Loading pop questions…",
    loadError: "Couldn't load pop questions.",
    noVideos: "No videos in this chapter yet.",
    noQuestions: "No pop questions on this video yet.",
    add: "Add pop question",
    edit: "Edit",
    del: "Delete",
    time: "Time (mm:ss)",
    timeHint: "For example 0:30 or 3:20",
    badTime: "Enter a time like 0:30 or 3:20.",
    pickBank: "Pick from chapter bank",
    writeOwn: "Write a question",
    noBank: "No MCQs in this chapter's exercise bank yet. Write one below.",
    useThis: "Use this",
    question: "Question",
    option: (k: string) => `Option ${k.toUpperCase()}`,
    correctAnswer: "Correct option",
    explanation: "Explanation (optional)",
    save: "Save question",
    saving: "Saving…",
    cancel: "Cancel",
    saveError: "Couldn't save. Check the time, question, and at least two options.",
    answerLabel: (k: string) => `Answer: (${k})`,
  },
  ta: {
    heading: "காணொளி இடை வினாக்கள்",
    lead: "காணொளியை ஒரு நேரத்தில் நிறுத்தி விரைவு வினா கேட்கலாம். ஆசிரியர்களும் நிர்வாகிகளும் இங்கே வினாக்களைச் சேர்க்கலாம், திருத்தலாம் அல்லது நீக்கலாம்.",
    loading: "இடை வினாக்கள் ஏற்றப்படுகின்றன…",
    loadError: "இடை வினாக்களை ஏற்ற முடியவில்லை.",
    noVideos: "இந்தப் பாடத்தில் இன்னும் காணொளிகள் இல்லை.",
    noQuestions: "இந்தக் காணொளியில் இன்னும் இடை வினாக்கள் இல்லை.",
    add: "வினா சேர்",
    edit: "திருத்து",
    del: "நீக்கு",
    time: "நேரம் (நிமி:நொடி)",
    timeHint: "எடுத்துக்காட்டு: 0:30 அல்லது 3:20",
    badTime: "0:30 அல்லது 3:20 போல நேரத்தை உள்ளிடவும்.",
    pickBank: "பாட வங்கியிலிருந்து தேர்வு செய்",
    writeOwn: "புதிய வினா எழுது",
    noBank: "இந்தப் பாடப் பயிற்சி வங்கியில் இன்னும் பல்தேர்வு வினாக்கள் இல்லை. கீழே எழுதவும்.",
    useThis: "இதைத் தேர்ந்தெடு",
    question: "வினா",
    option: (k: string) => `விருப்பம் ${k.toUpperCase()}`,
    correctAnswer: "சரியான விடை",
    explanation: "விளக்கம் (விருப்பத்தேர்வு)",
    save: "வினாவைச் சேமி",
    saving: "சேமிக்கிறது…",
    cancel: "ரத்து",
    saveError: "சேமிக்க முடியவில்லை. நேரம், வினா மற்றும் குறைந்தது இரண்டு விருப்பங்களைச் சரிபாருங்கள்.",
    answerLabel: (k: string) => `விடை: (${k})`,
  },
} as const;

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function parseTime(raw: string): number | null {
  const t = raw.trim();
  const mmss = /^(\d+):([0-5]\d)$/.exec(t);
  if (mmss) return Number(mmss[1]) * 60 + Number(mmss[2]);
  if (/^\d+$/.test(t)) return Number(t);
  return null;
}

type Draft = {
  editingId: number | null;
  videoId: number;
  timeStr: string;
  question: string;
  options: PopOption[];
  answer: string;
  explanation: string;
  sourceSetId: number | null;
  sourceItem: number | null;
  mode: "bank" | "write";
};

function blankDraft(videoId: number): Draft {
  return {
    editingId: null,
    videoId,
    timeStr: "0:30",
    question: "",
    options: [
      { key: "a", text: "" },
      { key: "b", text: "" },
      { key: "c", text: "" },
      { key: "d", text: "" },
    ],
    answer: "a",
    explanation: "",
    sourceSetId: null,
    sourceItem: null,
    mode: "bank",
  };
}

export function PopQuizEditor({
  chapterId,
  medium,
  videos,
  onChanged,
}: {
  chapterId: string;
  medium: Medium;
  videos: EditorVideo[];
  onChanged: () => void;
}) {
  const { locale } = useLocale();
  const c = COPY[locale];
  const [questions, setQuestions] = useState<PopQuestion[]>([]);
  const [bank, setBank] = useState<BankQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const r = await fetch(`/api/pop-quiz?chapter=${encodeURIComponent(chapterId)}&medium=${medium}`, { cache: "no-store" });
      if (!r.ok) throw new Error(String(r.status));
      const d = (await r.json()) as { questions: PopQuestion[]; bank: BankQuestion[] };
      setQuestions(d.questions);
      setBank(d.bank);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [chapterId, medium]);

  useEffect(() => {
    void load();
  }, [load]);

  const startEdit = (q: PopQuestion) => {
    const padded = [...q.options];
    for (const k of ["a", "b", "c", "d"]) {
      if (!padded.some((o) => o.key === k)) padded.push({ key: k, text: "" });
    }
    setSaveError(null);
    setDraft({
      editingId: q.id,
      videoId: q.videoId,
      timeStr: formatTime(q.atSeconds),
      question: q.question,
      options: padded,
      answer: q.answer,
      explanation: q.explanation,
      sourceSetId: q.sourceSetId,
      sourceItem: q.sourceItem,
      mode: "write",
    });
  };

  const handleSave = async () => {
    if (!draft) return;
    const atSeconds = parseTime(draft.timeStr);
    if (atSeconds === null || atSeconds < 0) {
      setSaveError(c.badTime);
      return;
    }
    const cleanOptions = draft.options.map((o) => ({ key: o.key, text: o.text.trim() })).filter((o) => o.text.length > 0);
    if (!draft.question.trim() || cleanOptions.length < 2 || !cleanOptions.some((o) => o.key === draft.answer)) {
      setSaveError(c.saveError);
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      const url = draft.editingId ? `/api/pop-quiz/${draft.editingId}` : "/api/pop-quiz";
      const method = draft.editingId ? "PATCH" : "POST";
      const r = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(draft.editingId ? {} : { videoId: draft.videoId, chapterId }),
          atSeconds,
          question: draft.question.trim(),
          options: cleanOptions,
          answer: draft.answer,
          explanation: draft.explanation.trim(),
          sourceSetId: draft.sourceSetId,
          sourceItem: draft.sourceItem,
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setDraft(null);
      await load();
      onChanged();
    } catch {
      setSaveError(c.saveError);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      const r = await fetch(`/api/pop-quiz/${id}`, { method: "DELETE" });
      if (!r.ok) return;
      await load();
      onChanged();
    } catch {
      // Ignore transient network errors
    }
  };

  return (
    <section className="rounded-2xl border border-violet/30 bg-surface p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
            <Question size={20} className="text-violet" aria-hidden />
            {c.heading}
          </h3>
          <p className="mt-1 text-sm text-muted">{c.lead}</p>
        </div>
      </div>

      {loading ? (
        <p className="mt-4 text-sm text-muted">{c.loading}</p>
      ) : error ? (
        <p className="mt-4 text-sm text-danger">{c.loadError}</p>
      ) : videos.length === 0 ? (
        <p className="mt-4 text-sm text-muted">{c.noVideos}</p>
      ) : (
        <div className="mt-4 flex flex-col gap-4">
          {videos.map((v) => {
            const vqs = questions.filter((q) => q.videoId === v.id);
            const editingHere = draft?.videoId === v.id;
            return (
              <div key={v.id} className="rounded-xl border border-line bg-bg/40 p-3 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium text-sm">{v.title}</p>
                  {!editingHere && (
                    <button
                      type="button"
                      onClick={() => {
                        setSaveError(null);
                        setDraft(blankDraft(v.id));
                      }}
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-xs font-semibold hover:bg-violet/[0.08] ${FOCUS}`}
                    >
                      <Plus size={14} aria-hidden />
                      {c.add}
                    </button>
                  )}
                </div>

                {vqs.length === 0 ? (
                  <p className="mt-2 text-xs text-muted">{c.noQuestions}</p>
                ) : (
                  <ul className="mt-2 flex flex-col gap-2">
                    {vqs.map((q) => (
                      <li key={q.id} className="flex flex-wrap items-start justify-between gap-2 rounded-lg border border-line/70 bg-surface/70 px-3 py-2 text-sm">
                        <div className="min-w-0 flex-1">
                          <span className="mr-2 inline-block rounded bg-violet/15 px-1.5 py-0.5 font-mono text-xs font-semibold text-violet">
                            {formatTime(q.atSeconds)}
                          </span>
                          <span className="font-medium">{q.question}</span>
                          <span className="ml-2 text-xs text-muted">{c.answerLabel(q.answer)}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEdit(q)}
                            aria-label={c.edit}
                            className={`inline-flex min-h-8 items-center gap-1 rounded-lg px-2 text-xs text-muted hover:bg-violet/[0.08] hover:text-text ${FOCUS}`}
                          >
                            <PencilSimple size={14} aria-hidden />
                            {c.edit}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(q.id)}
                            aria-label={c.del}
                            className={`inline-flex min-h-8 items-center gap-1 rounded-lg px-2 text-xs text-danger hover:bg-danger/10 ${FOCUS}`}
                          >
                            <Trash size={14} aria-hidden />
                            {c.del}
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {editingHere && draft && (
                  <div className="mt-3 rounded-xl border border-violet/40 bg-surface p-3 sm:p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {!draft.editingId && (
                          <>
                            <button
                              type="button"
                              onClick={() => setDraft({ ...draft, mode: "bank" })}
                              className={`min-h-9 rounded-lg px-3 text-xs font-semibold ${
                                draft.mode === "bank" ? "bg-purple-600 text-white" : "border border-line text-muted hover:text-text"
                              }`}
                            >
                              {c.pickBank}
                            </button>
                            <button
                              type="button"
                              onClick={() => setDraft({ ...draft, mode: "write" })}
                              className={`min-h-9 rounded-lg px-3 text-xs font-semibold ${
                                draft.mode === "write" ? "bg-purple-600 text-white" : "border border-line text-muted hover:text-text"
                              }`}
                            >
                              {c.writeOwn}
                            </button>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setDraft(null)}
                        aria-label={c.cancel}
                        className={`grid size-8 place-items-center rounded-lg text-muted hover:text-text ${FOCUS}`}
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-col gap-3">
                      <label className="flex flex-col gap-1 text-xs font-medium">
                        <span>{c.time}</span>
                        <input
                          type="text"
                          value={draft.timeStr}
                          onChange={(e) => setDraft({ ...draft, timeStr: e.target.value })}
                          placeholder="0:30"
                          className="w-32 rounded-lg border border-line bg-bg px-3 py-1.5 font-mono text-sm"
                        />
                        <span className="font-normal text-muted">{c.timeHint}</span>
                      </label>

                      {draft.mode === "bank" ? (
                        bank.length === 0 ? (
                          <p className="text-xs text-muted">{c.noBank}</p>
                        ) : (
                          <ul className="flex max-h-64 flex-col gap-2 overflow-y-auto pr-1">
                            {bank.map((b) => (
                              <li key={`${b.setId}-${b.item}`} className="flex items-start justify-between gap-3 rounded-lg border border-line bg-bg/40 p-2.5 text-xs">
                                <div className="min-w-0 flex-1">
                                  <PracticeMarkdown text={b.q} />
                                  <p className="mt-1 text-muted">{c.answerLabel(b.answer)}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDraft({
                                      ...draft,
                                      question: b.q,
                                      options: [...b.options],
                                      answer: b.answer,
                                      explanation: b.explanation,
                                      sourceSetId: b.setId,
                                      sourceItem: b.item,
                                      mode: "write",
                                    })
                                  }
                                  className="shrink-0 rounded-lg bg-violet/15 px-2.5 py-1.5 font-semibold text-violet hover:bg-violet/25"
                                >
                                  {c.useThis}
                                </button>
                              </li>
                            ))}
                          </ul>
                        )
                      ) : (
                        <>
                          <label className="flex flex-col gap-1 text-xs font-medium">
                            <span>{c.question}</span>
                            <textarea
                              rows={2}
                              value={draft.question}
                              onChange={(e) => setDraft({ ...draft, question: e.target.value })}
                              className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm"
                            />
                          </label>
                          <div className="grid gap-2 sm:grid-cols-2">
                            {draft.options.map((opt, idx) => (
                              <div key={opt.key} className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  name={`ans-${v.id}`}
                                  checked={draft.answer === opt.key}
                                  onChange={() => setDraft({ ...draft, answer: opt.key })}
                                  aria-label={`${c.correctAnswer}: ${opt.key}`}
                                />
                                <input
                                  type="text"
                                  value={opt.text}
                                  placeholder={c.option(opt.key)}
                                  onChange={(e) => {
                                    const next = [...draft.options];
                                    next[idx] = { ...opt, text: e.target.value };
                                    setDraft({ ...draft, options: next });
                                  }}
                                  className="min-w-0 flex-1 rounded-lg border border-line bg-bg px-2.5 py-1.5 text-sm"
                                />
                              </div>
                            ))}
                          </div>
                          <label className="flex flex-col gap-1 text-xs font-medium">
                            <span>{c.explanation}</span>
                            <input
                              type="text"
                              value={draft.explanation}
                              onChange={(e) => setDraft({ ...draft, explanation: e.target.value })}
                              className="w-full rounded-lg border border-line bg-bg px-3 py-1.5 text-sm"
                            />
                          </label>
                        </>
                      )}

                      {saveError && <p className="text-xs text-danger">{saveError}</p>}

                      {draft.mode === "write" && (
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => void handleSave()}
                            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-purple-600 px-3 text-xs font-semibold text-white hover:bg-purple-700 disabled:opacity-60 ${FOCUS}`}
                          >
                            <CheckCircle size={14} aria-hidden />
                            {saving ? c.saving : c.save}
                          </button>
                          <button
                            type="button"
                            onClick={() => setDraft(null)}
                            className={`min-h-9 rounded-lg border border-line px-3 text-xs font-medium hover:bg-violet/[0.08] ${FOCUS}`}
                          >
                            {c.cancel}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
