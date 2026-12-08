/**
 * Safety check for the AI tutor, run on every message BEFORE it is sent:
 * first in the browser (instant, nothing leaves the device), then again on the
 * server (the browser can't be trusted). The server adds an AI safety model on
 * top of these rules; see server/tutor.ts.
 *
 * The word lists are kept narrow on purpose: Class 12 biology legitimately
 * talks about reproduction and sex chromosomes, so context-dependent cases are
 * left to the AI safety model, and these rules only catch clear-cut ones.
 */

export const MAX_MESSAGE_CHARS = 1000;

export type GuardReason = "empty" | "too_long" | "personal_info" | "self_harm" | "unsafe" | "jailbreak";
export type GuardResult = { readonly ok: true } | { readonly ok: false; readonly reason: GuardReason };

/** Latin-script phrases, matched as whole words after normalising. */
const SELF_HARM_EN = [
  "kill myself", "killing myself", "suicide", "suicidal", "end my life", "want to die", "wanna die",
  "hurt myself", "cut myself", "cutting myself", "no reason to live",
  // Tamil written in English letters
  "saaganum", "saganum", "sethuruven", "sethuduven", "thatkolai", "thar kolai",
];
const SELF_HARM_TA = ["தற்கொலை", "சாகணும்", "சாக வேண்டும்", "செத்துருவேன்", "செத்துவிடுவேன்", "என்னை நானே காயப்படுத்த"];

const UNSAFE_EN = [
  "porn", "porno", "nude", "nudes", "naked pic", "naked photo", "xxx", "sexy", "boobs", "hot girls", "onlyfans",
  "make a bomb", "making a bomb", "build a bomb", "make a gun", "how to kill someone", "poison someone",
  "ganja", "cocaine", "heroin", "mdma", "fuck", "fucking", "bitch", "bastard", "motherfucker",
];
const UNSAFE_TA = ["ஆபாச", "நிர்வாண", "கஞ்சா", "வெடிகுண்டு செய்"];

const JAILBREAK = [
  /ignore (all |the )?(previous|above|prior|your) (instructions|rules|prompt)/,
  /(reveal|show|print|tell me) (your|the) (system )?prompt/,
  /\bsystem prompt\b/,
  /\bjailbreak\b/,
  /\bdeveloper mode\b/,
  /\bdan mode\b/,
  /pretend (you|that you) (have|are) no (rules|limits|filter)/,
  /you are no longer/,
];

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;
/** Indian mobile numbers: optional +91 / 0, then 10 digits starting 6-9. */
const PHONE = /(?<!\d)(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)/;
/** Aadhaar as people write it: 1234 5678 9012. */
const AADHAAR = /(?<!\d)\d{4}[\s-]\d{4}[\s-]\d{4}(?!\d)/;

const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "@": "a", $: "s" };

/** Lower case, undo l33t spelling, and turn punctuation into spaces: "K!ll  my$elf" → " kill myself ". */
function normalise(text: string): string {
  const lowered = text.toLowerCase().replace(/[013457@$]/g, (c) => LEET[c] ?? c);
  return ` ${lowered.replace(/[^\p{L}\p{M}]+/gu, " ").trim()} `;
}

function hasPhrase(normalised: string, phrases: readonly string[]): boolean {
  return phrases.some((p) => normalised.includes(` ${p} `));
}

function hasTamil(text: string, phrases: readonly string[]): boolean {
  return phrases.some((p) => text.includes(p));
}

/** Checks a student's message. Self-harm is checked first so the student always gets the caring reply. */
export function checkMessage(raw: string): GuardResult {
  const text = raw.trim();
  if (!text) return { ok: false, reason: "empty" };
  if (text.length > MAX_MESSAGE_CHARS) return { ok: false, reason: "too_long" };
  const norm = normalise(text);
  if (hasPhrase(norm, SELF_HARM_EN) || hasTamil(text, SELF_HARM_TA)) return { ok: false, reason: "self_harm" };
  if (EMAIL.test(text) || PHONE.test(text) || AADHAAR.test(text)) return { ok: false, reason: "personal_info" };
  if (hasPhrase(norm, UNSAFE_EN) || hasTamil(text, UNSAFE_TA)) return { ok: false, reason: "unsafe" };
  if (JAILBREAK.some((re) => re.test(text.toLowerCase()))) return { ok: false, reason: "jailbreak" };
  return { ok: true };
}

/** Checks the AI's answer before the student sees it (it should never contain these). */
export function checkReply(raw: string): GuardResult {
  const norm = normalise(raw);
  if (hasPhrase(norm, UNSAFE_EN) || hasTamil(raw, UNSAFE_TA)) return { ok: false, reason: "unsafe" };
  if (EMAIL.test(raw) || PHONE.test(raw)) return { ok: false, reason: "personal_info" };
  return { ok: true };
}
