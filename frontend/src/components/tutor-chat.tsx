"use client";

import { PaperPlaneRight, ShieldCheck, X } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { TUTOR_COPY } from "@/components/tutor-copy";
import { TutorAvatar, TutorMark } from "@/components/tutor-mark";
import { LOCALE_LABEL, LOCALES, type Locale } from "@/lib/i18n";
import { checkMessage, MAX_MESSAGE_CHARS, type GuardReason } from "@/lib/tutor-guard";
import { PracticeMarkdown } from "@/modules/practice/practice-markdown";

type Msg = { role: "user" | "assistant"; content: string };
/** A note from the app itself (safety, limits, errors): shown in the chat, never sent to the AI. */
type Note = { kind: "note"; tone: "warn" | "care" | "info"; text: string };
type Item = Msg | Note;

const isMsg = (i: Item): i is Msg => !("kind" in i);
const NOTE_TONE = {
  care: "border-teal/40 bg-teal/10",
  warn: "border-amber/40 bg-amber/10",
  info: "border-line bg-surface-2",
} as const;
/**
 * Models write maths as `$$x$$` on one line, `\[x\]` or `\(x\)`; the markdown
 * renderer only knows `$x$` and `$$` on its own lines, so convert first.
 */
export function normaliseMath(text: string): string {
  return text
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, m: string) => `\n$$\n${m.trim()}\n$$\n`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, m: string) => `$${m.trim()}$`)
    .replace(/^[ \t]*\$\$([^\n]+?)\$\$[ \t]*$/gm, (_, m: string) => `$$\n${m.trim()}\n$$`);
}

const FOCUS ="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

/** Floating study-buddy chat. Every message passes the safety check before it leaves the device. */
export function TutorChat() {
  const { locale } = useLocale();
  const [open, setOpen] = useState(false);
  // Follows the app language until the student picks one here.
  const [picked, setLang] = useState<Locale | null>(null);
  const lang = picked ?? locale;
  const [items, setItems] = useState<Item[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const c = TUTOR_COPY[lang];

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [items, sending]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }

  const note = (tone: Note["tone"], text: string) => setItems((prev) => [...prev, { kind: "note", tone, text }]);
  const blockedNote = (reason: GuardReason) => note(reason === "self_harm" ? "care" : "warn", c.blocked[reason]);

  async function send(raw: string) {
    if (sending) return;
    const text = raw.trim();
    // Guardrail, step 1: checked here before anything is sent.
    const check = checkMessage(text);
    if (!check.ok) {
      blockedNote(check.reason);
      if (check.reason !== "too_long") setDraft("");
      return;
    }
    const history: Msg[] = [...items.filter(isMsg), { role: "user", content: text }];
    setItems((prev) => [...prev, { role: "user", content: text }]);
    setDraft("");
    setSending(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale: lang, messages: history }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; remaining?: number; blocked?: GuardReason; error?: string };
      if (data.reply) {
        setItems((prev) => [...prev, { role: "assistant", content: data.reply! }]);
        if (typeof data.remaining === "number") setRemaining(data.remaining);
        return;
      }
      // Not answered: take the student's message out so it isn't sent again with the next question.
      setItems((prev) => {
        const at = prev.findLastIndex((i) => isMsg(i) && i.role === "user");
        return at < 0 ? prev : [...prev.slice(0, at), ...prev.slice(at + 1)];
      });
      if (data.blocked) blockedNote(data.blocked);
      else if (data.error === "limit") {
        setRemaining(0);
        note("info", c.limit);
      } else note("info", data.error === "not_configured" ? c.notConfigured : c.busy);
    } catch {
      note("info", c.offline);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  if (!open)
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={`group fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center gap-2.5 rounded-full bg-violet text-bg shadow-[0_10px_30px_-8px_rgb(76_29_149/0.55)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none sm:right-6 sm:bottom-6 sm:size-auto sm:py-1.5 sm:pr-5 sm:pl-1.5 ${FOCUS}`}
      >
        <span className="relative grid size-11 place-items-center rounded-full bg-bg/15">
          <TutorMark className="size-7" />
          <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-teal ring-2 ring-violet" aria-hidden />
        </span>
        <span className="sr-only font-display text-[15px] font-bold sm:not-sr-only">{c.open}</span>
      </button>
    );

  const empty = items.length === 0;
  return (
    <section
      role="dialog"
      aria-label={`${c.name}, ${c.role}`}
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="fixed inset-x-0 bottom-0 z-40 flex h-[min(88dvh,680px)] flex-col overflow-hidden rounded-t-3xl border border-line-strong bg-surface shadow-[0_24px_60px_-12px_rgb(24_18_43/0.45)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-3xl"
    >
      <header className="flex items-center gap-3 border-b border-line px-4 py-3">
        <TutorAvatar />
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-[16px] leading-tight font-bold">{c.name}</h2>
          <p className="truncate text-[13px] text-muted">{c.role}</p>
        </div>
        <div role="group" aria-label={c.language} className="flex rounded-full border border-line bg-surface-2 p-0.5">
          {LOCALES.map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className={`h-8 min-w-11 rounded-full px-2.5 text-[13px] font-semibold transition-colors ${lang === l ? "bg-violet text-bg" : "text-muted hover:text-text"} ${FOCUS}`}
            >
              {LOCALE_LABEL[l].short}
            </button>
          ))}
        </div>
        <button type="button" onClick={close} aria-label={c.close} className={`grid size-11 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-text ${FOCUS}`}>
          <X size={20} aria-hidden />
        </button>
      </header>

      <div ref={listRef} aria-live="polite" className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-5">
        <div className="flex items-end gap-2">
          <TutorAvatar size="sm" />
          <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-surface-2 px-3.5 py-2.5 text-[16px] leading-relaxed">{c.hello}</p>
        </div>
        {empty && (
          <ul className="flex flex-col items-start gap-2 pl-9">
            {c.suggestions.map((s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => void send(s)}
                  className={`min-h-11 rounded-full border border-violet/30 px-4 text-left text-[15px] text-violet transition-colors hover:bg-violet-deep ${FOCUS}`}
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        )}
        {items.map((item, i) =>
          !isMsg(item) ? (
            <p key={i} role={item.tone === "info" ? undefined : "alert"} className={`rounded-2xl border px-3.5 py-2.5 text-[15px] leading-relaxed ${NOTE_TONE[item.tone]}`}>
              {item.text}
            </p>
          ) : item.role === "user" ? (
            <p key={i} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-violet px-3.5 py-2.5 text-[16px] leading-relaxed whitespace-pre-wrap text-bg">
              {item.content}
            </p>
          ) : (
            <div key={i} className="flex items-end gap-2">
              <TutorAvatar size="sm" />
              <div className="max-w-[85%] min-w-0 rounded-2xl rounded-bl-md bg-surface-2 px-3.5 py-2.5">
                <PracticeMarkdown text={normaliseMath(item.content)} />
              </div>
            </div>
          ),
        )}
        {sending && (
          <div role="status" className="flex items-end gap-2">
            <TutorAvatar size="sm" />
            <span className="flex h-10 items-center gap-1 rounded-2xl rounded-bl-md bg-surface-2 px-4">
              <span className="sr-only">{c.thinking}</span>
              {[0, 150, 300].map((d) => (
                <span key={d} style={{ animationDelay: `${d}ms` }} className="size-2 animate-bounce rounded-full bg-muted motion-reduce:animate-none" aria-hidden />
              ))}
            </span>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(draft);
        }}
        className="border-t border-line px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-end gap-2 rounded-2xl border border-line bg-surface-2 p-1.5 focus-within:border-violet/60">
          <textarea
            ref={inputRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send(draft);
              }
            }}
            rows={1}
            maxLength={MAX_MESSAGE_CHARS + 50}
            placeholder={c.placeholder}
            aria-label={c.placeholder}
            className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-2.5 py-2.5 text-[16px] leading-snug placeholder:text-muted focus:outline-none [field-sizing:content]"
          />
          <button
            type="submit"
            disabled={sending || remaining === 0 || !draft.trim()}
            aria-label={c.send}
            className={`grid size-11 shrink-0 place-items-center rounded-xl bg-violet text-bg transition-opacity disabled:opacity-40 ${FOCUS}`}
          >
            <PaperPlaneRight size={20} weight="fill" aria-hidden />
          </button>
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 px-1 text-[12px] text-muted">
          <span className="flex items-center gap-1">
            <ShieldCheck size={14} weight="fill" className="text-teal" aria-hidden />
            {c.safe}
          </span>
          {remaining !== null && <span className="ml-auto font-mono">{c.left(remaining)}</span>}
        </p>
      </form>
    </section>
  );
}
