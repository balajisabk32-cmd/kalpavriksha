/**
 * Student progress shared by every module (XP, lessons, quiz, growth log).
 * Pure functions only: the browser store lives in `components/progress-store.ts`.
 * Kept on the device until the shared student profile has a server.
 */

import { LOCALES, type Locale } from "@/lib/i18n";

export const AREAS = ["academics", "sports", "arts", "leadership", "service", "communication"] as const;
export type Area = (typeof AREAS)[number];

export const AVATARS = ["cat", "dog", "bird", "butterfly", "fish", "rabbit", "horse", "cow"] as const;
export type AvatarId = (typeof AVATARS)[number];

/**
 * The app adapts to three school stages: look, content and difficulty all follow
 * the band chosen at entry. Boundaries follow the Indian primary / secondary /
 * higher-secondary split.
 */
export const BANDS = ["junior", "middle", "senior"] as const;
export type Band = (typeof BANDS)[number];
export const BAND_GRADES: Record<Band, readonly number[]> = {
  junior: [1, 2, 3],
  middle: [4, 5, 6, 7, 8, 9, 10],
  senior: [11, 12],
};

export function bandOf(grade: number): Band {
  if (grade <= 3) return "junior";
  if (grade <= 10) return "middle";
  return "senior";
}

const BOARD_CODE: Record<string, string> = { tn_state: "TN", cbse: "CBSE", icse: "ICSE" };

/**
 * Readable student code: board, class and the year the profile was created
 * (for example `KV-TN-6-2026`). No random digits — every part means something.
 */
export function makeStudentId(board: string | undefined, grade: number, date = new Date()): string {
  const boardCode = BOARD_CODE[board ?? ""] ?? "GEN";
  return `KV-${boardCode}-${Math.round(grade)}-${date.getFullYear()}`;
}

export type Activity = { readonly id: string; readonly area: Area; readonly title: string; readonly date: string };

/** One subject's self-reported mark in a school exam (Quarterly, Half-yearly, …). */
export type ExamMark = {
  readonly id: string;
  /** Exam name as the student typed it, e.g. "Half-yearly". */
  readonly exam: string;
  /** Curriculum subject id, so the same subject lines up across exams. */
  readonly subjectId: string;
  /** Subject name shown when the id is not in the current track. */
  readonly subject: string;
  readonly score: number;
  readonly max: number;
  /** Local date (YYYY-MM-DD) of the exam. */
  readonly date: string;
};

export type LastAccessed = {
  readonly standard: number;
  readonly subjectId: string;
  readonly chapterId: string;
  readonly timestamp: string;
};

export type Profile = {
  readonly name: string;
  readonly avatar: AvatarId;
  readonly grade: number;
  readonly studentId: string;
  readonly email?: string;
  readonly preferredLanguage?: Locale;
  readonly seniorGroup?: string;
  readonly board?: string;
  readonly lastAccessed?: LastAccessed;
};

export type Progress = {
  readonly version: 1;
  readonly profile: Profile | null;
  readonly xp: number;
  readonly lessonsDone: readonly string[];
  readonly songsHeard: readonly string[];
  /** Best quiz result as a whole percentage. */
  readonly quizBest: number;
  readonly activities: readonly Activity[];
  /** Ids of deleted activities, kept so a delete wins when devices merge. */
  readonly removedActivities: readonly string[];
  /** Self-reported exam marks, newest first. */
  readonly marks: readonly ExamMark[];
  /** Ids of deleted marks, kept so a delete wins when devices merge. */
  readonly removedMarks: readonly string[];
  /** Local dates (YYYY-MM-DD) on which the student earned anything. */
  readonly activeDays: readonly string[];
  /** Spaced-review state per practice question id (Daily 5 and the mistake notebook). */
  readonly review: Readonly<Record<string, ReviewItem>>;
  /** "Did this help?" votes on Life Link analogy cards: 1 = helped, -1 = didn't. */
  readonly analogyVotes: Readonly<Record<string, 1 | -1>>;
  /** Saved chapters: true = saved, false = un-saved (kept so the removal wins when devices merge). */
  readonly bookmarks: Readonly<Record<string, boolean>>;
};

/**
 * Leitner box for one practice question. Box 1 comes back tomorrow; each right
 * answer moves it up a box and further out; a wrong answer sends it back to box 1.
 */
export type ReviewItem = {
  readonly chapterId: string;
  readonly box: number;
  /** Local date (YYYY-MM-DD) the question is next due. */
  readonly due: string;
  /** How many times the student has got it wrong. */
  readonly lapses: number;
  /** Whether the latest answer was right. */
  readonly lastCorrect: boolean;
};

export const EMPTY_PROGRESS: Progress = {
  version: 1,
  profile: null,
  xp: 0,
  lessonsDone: [],
  songsHeard: [],
  quizBest: 0,
  activities: [],
  removedActivities: [],
  marks: [],
  removedMarks: [],
  activeDays: [],
  review: {},
  analogyVotes: {},
  bookmarks: {},
};

export const XP = { lesson: 20, song: 10, quizCorrect: 10, activity: 15, reviewCorrect: 5 } as const;

const LEVEL_SPAN = 100;

export function levelOf(xp: number): { level: number; into: number; span: number } {
  return { level: Math.floor(xp / LEVEL_SPAN) + 1, into: xp % LEVEL_SPAN, span: LEVEL_SPAN };
}

/** Local calendar date as YYYY-MM-DD. */
export function localDay(date = new Date()): string {
  return date.toLocaleDateString("en-CA");
}

/** The local date `n` days after `day` (negative goes back). */
export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() + n);
  return localDay(d);
}

function previousDay(day: string): string {
  return addDays(day, -1);
}

/** Consecutive active days ending today (or yesterday, so the streak survives until the day ends). */
export function streak(days: readonly string[], today: string): number {
  const set = new Set(days);
  let cursor = set.has(today) ? today : previousDay(today);
  let count = 0;
  while (set.has(cursor)) {
    count += 1;
    cursor = previousDay(cursor);
  }
  return count;
}

function markActive(p: Progress, today: string): readonly string[] {
  return p.activeDays.includes(today) ? p.activeDays : [...p.activeDays, today].slice(-60);
}

export function completeLesson(p: Progress, lessonId: string, today: string): Progress {
  if (p.lessonsDone.includes(lessonId)) return p;
  return { ...p, xp: p.xp + XP.lesson, lessonsDone: [...p.lessonsDone, lessonId], activeDays: markActive(p, today) };
}

export function completeSong(p: Progress, songId: string, today: string): Progress {
  if (p.songsHeard.includes(songId)) return p;
  return { ...p, xp: p.xp + XP.song, songsHeard: [...p.songsHeard, songId], activeDays: markActive(p, today) };
}

export function recordQuiz(p: Progress, correct: number, total: number, today: string): Progress {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  return {
    ...p,
    xp: p.xp + correct * XP.quizCorrect,
    quizBest: Math.max(p.quizBest, percent),
    activeDays: markActive(p, today),
  };
}

export function logActivity(p: Progress, activity: Activity, today: string): Progress {
  return {
    ...p,
    xp: p.xp + XP.activity,
    activities: [activity, ...p.activities].slice(0, 200),
    activeDays: markActive(p, today),
  };
}

export function removeActivity(p: Progress, id: string): Progress {
  return {
    ...p,
    activities: p.activities.filter((a) => a.id !== id),
    removedActivities: [...p.removedActivities, id].slice(-200),
  };
}

const MAX_MARKS = 300;

/** Adds one exam's subject marks. No XP: marks are self-reported. */
export function addExamMarks(p: Progress, marks: readonly ExamMark[], today: string): Progress {
  if (marks.length === 0) return p;
  return { ...p, marks: [...marks, ...p.marks].slice(0, MAX_MARKS), activeDays: markActive(p, today) };
}

/** Deletes every subject mark of one exam (same name and date). */
export function removeExam(p: Progress, exam: string, date: string): Progress {
  const gone = p.marks.filter((m) => m.exam === exam && m.date === date).map((m) => m.id);
  if (gone.length === 0) return p;
  const ids = new Set(gone);
  return {
    ...p,
    marks: p.marks.filter((m) => !ids.has(m.id)),
    removedMarks: [...p.removedMarks, ...gone].slice(-MAX_MARKS),
  };
}

export type ExamSummary = {
  readonly key: string;
  readonly exam: string;
  readonly date: string;
  /** Whole percentage over all subjects (total scored / total max). */
  readonly percent: number;
  readonly marks: readonly ExamMark[];
};

/** Marks grouped into exams, oldest first. */
export function examSummaries(marks: readonly ExamMark[]): ExamSummary[] {
  const groups = new Map<string, ExamMark[]>();
  for (const m of marks) {
    const key = `${m.date}|${m.exam}`;
    groups.set(key, [...(groups.get(key) ?? []), m]);
  }
  return [...groups.entries()]
    .map(([key, list]) => {
      const scored = list.reduce((n, m) => n + m.score, 0);
      const max = list.reduce((n, m) => n + m.max, 0);
      return { key, exam: list[0]!.exam, date: list[0]!.date, percent: max ? Math.round((scored / max) * 100) : 0, marks: list };
    })
    .sort((a, b) => a.date.localeCompare(b.date) || a.exam.localeCompare(b.exam));
}

export function setProfile(p: Progress, profile: Profile | null): Progress {
  return { ...p, profile };
}

export function setLastAccessed(
  p: Progress,
  record: { standard: number; subjectId: string; chapterId: string },
): Progress {
  if (!p.profile) return p;
  const updatedProfile: Profile = {
    ...p.profile,
    lastAccessed: {
      standard: record.standard,
      subjectId: record.subjectId,
      chapterId: record.chapterId,
      timestamp: new Date().toISOString(),
    },
  };
  return { ...p, profile: updatedProfile };
}

export function updateStudentProfile(p: Progress, updates: Partial<Profile>): Progress {
  if (!p.profile) return p;
  const updatedProfile: Profile = {
    ...p.profile,
    ...updates,
    grade: updates.grade !== undefined ? Math.round(updates.grade) : p.profile.grade,
  };
  return { ...p, profile: updatedProfile };
}

/**
 * 0..1 per growth area. Logged activities fill an area with diminishing returns;
 * lessons and quiz results also feed academics and communication.
 */
export function skillScores(p: Progress): Record<Area, number> {
  const counts = Object.fromEntries(AREAS.map((a) => [a, 0])) as Record<Area, number>;
  for (const a of p.activities) counts[a.area] += 1;
  counts.academics += p.lessonsDone.length * 0.5 + p.quizBest / 40;
  counts.communication += p.songsHeard.length * 0.5;
  const fill = (n: number) => Math.round((0.12 + 0.88 * (1 - Math.exp(-n / 3))) * 100) / 100;
  return Object.fromEntries(AREAS.map((a) => [a, fill(counts[a])])) as Record<Area, number>;
}

export type BadgeId = "first-leaf" | "bookworm" | "scholar" | "quiz-star" | "all-rounder" | "streak-3" | "singer";

export function badges(p: Progress, today: string): { id: BadgeId; earned: boolean }[] {
  const areas = new Set(p.activities.map((a) => a.area));
  return [
    { id: "first-leaf", earned: p.activities.length > 0 },
    // Every band has at least four lessons, so every student can earn it.
    { id: "bookworm", earned: p.lessonsDone.length >= 4 },
    { id: "scholar", earned: p.lessonsDone.length >= 10 },
    { id: "quiz-star", earned: p.quizBest >= 80 },
    { id: "singer", earned: p.songsHeard.length >= 2 },
    { id: "all-rounder", earned: areas.size === AREAS.length },
    { id: "streak-3", earned: streak(p.activeDays, today) >= 3 },
  ];
}

// ---------- Spaced review (Daily 5) and the mistake notebook ----------

/** Days until a question in box N (index N-1) comes back. */
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30] as const;
export const MAX_BOX = REVIEW_INTERVALS.length;
/** A question has left the mistake notebook once it climbs to this box. */
export const MASTERED_BOX = 3;
export const DAILY_REVIEW_SIZE = 5;
const MAX_REVIEW_ITEMS = 1500;

/**
 * Record one answer to a practice question, from a chapter's practice tab or a
 * review session. New questions enter box 2 when answered right first time (back
 * in 3 days) or box 1 when wrong (back tomorrow, and into the mistake notebook).
 * Only review answers (`fromReview`) earn review XP; chapter quizzes earn quiz XP.
 */
export function recordAnswer(
  p: Progress,
  answer: { questionId: string; chapterId: string; correct: boolean; fromReview?: boolean },
  today: string,
): Progress {
  const prev = p.review[answer.questionId];
  let box: number;
  if (!prev) box = answer.correct ? 2 : 1;
  else box = answer.correct ? Math.min(MAX_BOX, prev.box + 1) : 1;

  const item: ReviewItem = {
    chapterId: answer.chapterId,
    box,
    due: addDays(today, REVIEW_INTERVALS[box - 1] ?? 1),
    lapses: (prev?.lapses ?? 0) + (answer.correct ? 0 : 1),
    lastCorrect: answer.correct,
  };

  let review: Record<string, ReviewItem> = { ...p.review, [answer.questionId]: item };
  const ids = Object.keys(review);
  if (ids.length > MAX_REVIEW_ITEMS) {
    // Drop the best-known questions first so the notebook never loses a mistake.
    const drop = ids
      .filter((id) => id !== answer.questionId)
      .sort((a, b) => review[b]!.box - review[a]!.box || review[b]!.due.localeCompare(review[a]!.due))
      .slice(0, ids.length - MAX_REVIEW_ITEMS);
    const dropSet = new Set(drop);
    review = Object.fromEntries(Object.entries(review).filter(([id]) => !dropSet.has(id)));
  }

  const xp = answer.fromReview && answer.correct ? p.xp + XP.reviewCorrect : p.xp;
  return { ...p, xp, review, activeDays: markActive(p, today) };
}

/** Questions due today or earlier, most overdue and weakest first. */
export function dueReviews(p: Progress, today: string, limit = DAILY_REVIEW_SIZE): string[] {
  return Object.entries(p.review)
    .filter(([, item]) => item.due <= today)
    .sort(([, a], [, b]) => a.due.localeCompare(b.due) || a.box - b.box)
    .slice(0, limit)
    .map(([id]) => id);
}

/** The mistake notebook: questions answered wrong at least once and not yet mastered. */
export function mistakes(p: Progress): string[] {
  return Object.entries(p.review)
    .filter(([, item]) => item.lapses > 0 && item.box < MASTERED_BOX)
    .sort(([, a], [, b]) => b.lapses - a.lapses || a.due.localeCompare(b.due))
    .map(([id]) => id);
}

export function voteAnalogy(p: Progress, analogyId: string, vote: 1 | -1 | null): Progress {
  const analogyVotes = { ...p.analogyVotes };
  if (vote === null) delete analogyVotes[analogyId];
  else analogyVotes[analogyId] = vote;
  return { ...p, analogyVotes };
}

export function setBookmark(p: Progress, chapterId: string, saved: boolean): Progress {
  if ((p.bookmarks[chapterId] ?? false) === saved) return p;
  return { ...p, bookmarks: { ...p.bookmarks, [chapterId]: saved } };
}

export const isBookmarked = (p: Progress, chapterId: string) => p.bookmarks[chapterId] === true;

// ---------- Defensive parsing of stored data ----------

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const isStr = (v: unknown): v is string => typeof v === "string";
const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter(isStr) : []);
const num = (v: unknown, fallback = 0) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : fallback);

function parseActivity(v: unknown): Activity | null {
  if (!isObj(v) || !isStr(v.id) || !isStr(v.title) || !isStr(v.date)) return null;
  if (!(AREAS as readonly unknown[]).includes(v.area)) return null;
  return { id: v.id, area: v.area as Area, title: v.title.slice(0, 80), date: v.date };
}

function parseMark(v: unknown): ExamMark | null {
  if (!isObj(v) || !isStr(v.id) || !isStr(v.exam) || !isStr(v.subjectId) || !isStr(v.subject) || !isStr(v.date)) return null;
  const max = num(v.max);
  const score = num(v.score);
  if (max <= 0 || max > 1000 || score < 0 || score > max) return null;
  return { id: v.id, exam: v.exam.slice(0, 40), subjectId: v.subjectId.slice(0, 80), subject: v.subject.slice(0, 60), score, max, date: v.date };
}

export function parseProfile(v: unknown): Profile | null {
  if (!isObj(v) || !isStr(v.name) || !isStr(v.studentId)) return null;
  if (!(AVATARS as readonly unknown[]).includes(v.avatar)) return null;
  const grade = Math.round(num(v.grade, 6));
  if (grade < 1 || grade > 12) return null;

  const email = isStr(v.email) ? v.email.slice(0, 80) : undefined;
  const preferredLanguage = (LOCALES as readonly unknown[]).includes(v.preferredLanguage)
    ? (v.preferredLanguage as Locale)
    : undefined;
  const seniorGroup = isStr(v.seniorGroup) ? v.seniorGroup.slice(0, 32) : undefined;
  const board = isStr(v.board) ? v.board.slice(0, 50) : undefined;

  let lastAccessed: LastAccessed | undefined;
  if (isObj(v.lastAccessed) && isStr(v.lastAccessed.subjectId) && isStr(v.lastAccessed.chapterId)) {
    lastAccessed = {
      standard: num(v.lastAccessed.standard, grade),
      subjectId: v.lastAccessed.subjectId,
      chapterId: v.lastAccessed.chapterId,
      timestamp: isStr(v.lastAccessed.timestamp) ? v.lastAccessed.timestamp : new Date().toISOString(),
    };
  }

  return {
    name: v.name.slice(0, 24),
    avatar: v.avatar as AvatarId,
    grade,
    studentId: v.studentId,
    email,
    preferredLanguage,
    seniorGroup,
    board,
    lastAccessed,
  };
}

function parseReview(v: unknown): Record<string, ReviewItem> {
  if (!isObj(v)) return {};
  const out: Record<string, ReviewItem> = {};
  for (const [id, item] of Object.entries(v)) {
    if (!isObj(item) || !isStr(item.chapterId) || !isStr(item.due)) continue;
    out[id] = {
      chapterId: item.chapterId,
      box: Math.min(MAX_BOX, Math.max(1, Math.round(num(item.box, 1)))),
      due: item.due,
      lapses: Math.round(num(item.lapses)),
      lastCorrect: item.lastCorrect === true,
    };
  }
  return out;
}

function parseBookmarks(v: unknown): Record<string, boolean> {
  if (!isObj(v)) return {};
  const out: Record<string, boolean> = {};
  for (const [id, saved] of Object.entries(v)) if (typeof saved === "boolean" && id.length <= 80) out[id] = saved;
  return out;
}

function parseVotes(v: unknown): Record<string, 1 | -1> {
  if (!isObj(v)) return {};
  const out: Record<string, 1 | -1> = {};
  for (const [id, vote] of Object.entries(v)) if (vote === 1 || vote === -1) out[id] = vote;
  return out;
}

export function parseProgress(raw: unknown): Progress {
  if (!isObj(raw) || raw.version !== 1) return EMPTY_PROGRESS;
  return {
    version: 1,
    profile: parseProfile(raw.profile),
    xp: num(raw.xp),
    lessonsDone: strings(raw.lessonsDone),
    songsHeard: strings(raw.songsHeard),
    quizBest: Math.min(100, num(raw.quizBest)),
    activities: Array.isArray(raw.activities)
      ? raw.activities.map(parseActivity).filter((a): a is Activity => a !== null)
      : [],
    removedActivities: strings(raw.removedActivities),
    marks: Array.isArray(raw.marks) ? raw.marks.map(parseMark).filter((m): m is ExamMark => m !== null) : [],
    removedMarks: strings(raw.removedMarks),
    activeDays: strings(raw.activeDays),
    review: parseReview(raw.review),
    analogyVotes: parseVotes(raw.analogyVotes),
    bookmarks: parseBookmarks(raw.bookmarks),
  };
}

const union = (a: readonly string[], b: readonly string[]) => [...new Set([...a, ...b])];

/**
 * Combines this device's progress with the copy saved on the server, so
 * nothing earned on either is lost: lists are joined, counts take the larger
 * value, and where both have the same review card or vote, this device's
 * (the most recent action) wins. The profile always comes from `local`, which
 * the app has already filled from the signed-in account.
 */
export function mergeProgress(local: Progress, remote: Progress): Progress {
  const activities = new Map(remote.activities.map((a) => [a.id, a]));
  for (const a of local.activities) activities.set(a.id, a);
  const removedActivities = union(remote.removedActivities, local.removedActivities).slice(-200);
  const removed = new Set(removedActivities);
  const marks = new Map(remote.marks.map((m) => [m.id, m]));
  for (const m of local.marks) marks.set(m.id, m);
  const removedMarks = union(remote.removedMarks, local.removedMarks).slice(-MAX_MARKS);
  const marksGone = new Set(removedMarks);
  // A new phone has no "last lesson" yet: take the one saved from the other device.
  const profile =
    local.profile && !local.profile.lastAccessed && remote.profile?.lastAccessed
      ? { ...local.profile, lastAccessed: remote.profile.lastAccessed }
      : (local.profile ?? remote.profile);
  return {
    version: 1,
    profile,
    xp: Math.max(local.xp, remote.xp),
    lessonsDone: union(remote.lessonsDone, local.lessonsDone),
    songsHeard: union(remote.songsHeard, local.songsHeard),
    quizBest: Math.max(local.quizBest, remote.quizBest),
    activities: [...activities.values()].filter((a) => !removed.has(a.id)),
    removedActivities,
    marks: [...marks.values()]
      .filter((m) => !marksGone.has(m.id))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, MAX_MARKS),
    removedMarks,
    activeDays: union(remote.activeDays, local.activeDays).sort(),
    review: { ...remote.review, ...local.review },
    analogyVotes: { ...remote.analogyVotes, ...local.analogyVotes },
    bookmarks: { ...remote.bookmarks, ...local.bookmarks },
  };
}
