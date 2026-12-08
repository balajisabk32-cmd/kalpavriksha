/**
 * Database tables (Postgres). Phase 1: people, sign-in and class history.
 * Later phases add content, quizzes and marks — see docs/platform-build-plan.md §4.
 *
 * After changing this file run `npm run db:generate` to write a migration.
 */
import { sql } from "drizzle-orm";
import { bigint, boolean, check, index, integer, jsonb, pgTable, primaryKey, serial, smallint, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";

export const ROLES = ["admin", "teacher", "student"] as const;
export type Role = (typeof ROLES)[number];
export const USER_STATUSES = ["active", "archived"] as const;
export type UserStatus = (typeof USER_STATUSES)[number];
export const MEDIUMS = ["en", "ta"] as const;
export type Medium = (typeof MEDIUMS)[number];
export const CHANGE_REASONS = ["created", "auto", "admin", "graduated", "restored"] as const;
export type ChangeReason = (typeof CHANGE_REASONS)[number];

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    role: text("role", { enum: ROLES }).notNull(),
    /** Lower-case, unique. Students sign in with this. */
    username: text("username").notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    displayName: text("display_name").notNull(),
    status: text("status", { enum: USER_STATUSES }).notNull().default("active"),
    /** Wrong passwords in a row; reset on a good sign-in. */
    failedLogins: smallint("failed_logins").notNull().default(0),
    lockedUntil: timestamp("locked_until", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  },
  (t) => [
    check("users_username_format", sql`${t.username} ~ '^[a-z0-9._-]{3,32}$'`),
    index("users_role_status_idx").on(t.role, t.status),
  ],
);

export const students = pgTable(
  "students",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    /** Class 4–12. */
    standard: smallint("standard").notNull(),
    /** Medium of instruction: which video and textbook language to show first. */
    medium: text("medium", { enum: MEDIUMS }).notNull().default("en"),
    /** Higher-secondary stream (Class 11–12), e.g. "cs". Null below Class 11 or until chosen. */
    groupId: text("group_id"),
    section: text("section"),
    /** The academic year (start year, e.g. 2026 for 2026–27) this class is for. */
    promotedForYear: smallint("promoted_for_year").notNull(),
    admissionYear: smallint("admission_year").notNull(),
  },
  (t) => [
    check("students_standard_range", sql`${t.standard} between 4 and 12`),
    index("students_standard_idx").on(t.standard),
  ],
);

export const sessions = pgTable(
  "sessions",
  {
    /** SHA-256 of the cookie token, so a leaked table can't be used to sign in. */
    id: text("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

/** Every class change: on creation, yearly promotion, by an admin, on finishing Class 12. */
export const classChanges = pgTable(
  "class_changes",
  {
    id: serial("id").primaryKey(),
    studentId: uuid("student_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    fromStandard: smallint("from_standard"),
    toStandard: smallint("to_standard"),
    fromGroup: text("from_group"),
    toGroup: text("to_group"),
    reason: text("reason", { enum: CHANGE_REASONS }).notNull(),
    academicYear: smallint("academic_year").notNull(),
    byUserId: uuid("by_user_id").references(() => users.id, { onDelete: "set null" }),
    at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("class_changes_student_idx").on(t.studentId)],
);

/** Small key/value settings, e.g. the promotion date. */
export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Runs of the yearly promotion, so the same year is never applied twice by mistake. */
export const promotionRuns = pgTable("promotion_runs", {
  id: serial("id").primaryKey(),
  academicYear: smallint("academic_year").notNull(),
  ranAt: timestamp("ran_at", { withTimezone: true }).notNull().defaultNow(),
  promoted: integer("promoted").notNull(),
  graduated: integer("graduated").notNull(),
  byUserId: uuid("by_user_id").references(() => users.id, { onDelete: "set null" }),
});

// ---------------------------------------------------------------------------
// Content (Phase 2): videos by textbook unit, textbooks and chapter page ranges.
// ---------------------------------------------------------------------------

export const UNIT_MATCHES = ["title", "number", "order", "manual", "subject"] as const;
export type UnitMatch = (typeof UNIT_MATCHES)[number];

/**
 * A unit of the textbook as the content team lists it (Term 1 · Unit 2 · "Matter and Materials").
 * `chapterId` links it to an app chapter (curriculum-data.ts); `match` says how that link was made.
 * `unitNo` null = videos for the whole subject (e.g. one playlist for every chapter).
 */
export const contentUnits = pgTable(
  "content_units",
  {
    id: serial("id").primaryKey(),
    standard: smallint("standard").notNull(),
    subjectId: text("subject_id").notNull(),
    medium: text("medium", { enum: MEDIUMS }).notNull(),
    term: smallint("term"),
    unitNo: smallint("unit_no"),
    title: text("title").notNull(),
    chapterId: text("chapter_id"),
    match: text("match", { enum: UNIT_MATCHES }),
    source: text("source"),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    unique("content_units_key").on(t.standard, t.subjectId, t.medium, t.term, t.unitNo).nullsNotDistinct(),
    index("content_units_chapter_idx").on(t.chapterId),
  ],
);

export const VIDEO_KINDS = ["lesson", "qa"] as const;
export type VideoKind = (typeof VIDEO_KINDS)[number];

/** One YouTube video or playlist inside a unit, in teaching order. */
export const videos = pgTable(
  "videos",
  {
    id: serial("id").primaryKey(),
    unitId: integer("unit_id")
      .notNull()
      .references(() => contentUnits.id, { onDelete: "cascade" }),
    kind: text("kind", { enum: VIDEO_KINDS }).notNull().default("lesson"),
    title: text("title").notNull(),
    youtubeId: text("youtube_id"),
    playlistId: text("playlist_id"),
    position: smallint("position").notNull(),
    note: text("note"),
  },
  (t) => [
    check("videos_one_source", sql`(${t.youtubeId} is null) <> (${t.playlistId} is null)`),
    index("videos_unit_idx").on(t.unitId),
  ],
);

/** A textbook PDF (one file per book or per term volume). */
export const textbooks = pgTable(
  "textbooks",
  {
    id: serial("id").primaryKey(),
    standard: smallint("standard").notNull(),
    subjectId: text("subject_id").notNull(),
    medium: text("medium", { enum: MEDIUMS }).notNull(),
    term: smallint("term"),
    title: text("title").notNull(),
    /** Key in file storage (local folder now, Cloudflare R2 later). */
    storageKey: text("storage_key").notNull().unique(),
    sizeBytes: bigint("size_bytes", { mode: "number" }).notNull(),
    pages: smallint("pages"),
    uploadedAt: timestamp("uploaded_at", { withTimezone: true }).notNull().defaultNow(),
    uploadedBy: uuid("uploaded_by").references(() => users.id, { onDelete: "set null" }),
  },
  (t) => [index("textbooks_subject_idx").on(t.standard, t.subjectId)],
);

/** Which pages of a textbook a chapter covers, so the reader opens at the right page. */
export const chapterPages = pgTable(
  "chapter_pages",
  {
    chapterId: text("chapter_id").notNull(),
    textbookId: integer("textbook_id")
      .notNull()
      .references(() => textbooks.id, { onDelete: "cascade" }),
    startPage: smallint("start_page").notNull(),
    endPage: smallint("end_page").notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.chapterId, t.textbookId] }),
    check("chapter_pages_range", sql`${t.startPage} >= 1 and ${t.endPage} >= ${t.startPage}`),
  ],
);

// ---------------------------------------------------------------------------
// Learning progress (Phase 3)
// ---------------------------------------------------------------------------

/** How much of each video a student has watched. */
export const videoViews = pgTable(
  "video_views",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    videoId: integer("video_id")
      .notNull()
      .references(() => videos.id, { onDelete: "cascade" }),
    /** Furthest point reached, in seconds. */
    seconds: integer("seconds").notNull().default(0),
    duration: integer("duration"),
    completed: boolean("completed").notNull().default(false),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.videoId] })],
);

/**
 * A student's device progress (XP, lessons done, review cards…), the same shape
 * as `Progress` in lib/progress.ts, so it follows them to any device.
 */
export const studentProgress = pgTable("student_progress", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  data: jsonb("data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// Chapter explanations (Phase 6)
// ---------------------------------------------------------------------------

export const EXPLANATION_STATUSES = ["draft", "published"] as const;
export type ExplanationStatus = (typeof EXPLANATION_STATUSES)[number];

/**
 * A simple explanation of a chapter with real-life analogies, one per medium.
 * Written with an AI helper (Gemini) and checked by staff before students see it.
 * `data` has the shape of `Explanation` in server/explanations.ts.
 */
export const chapterExplanations = pgTable(
  "chapter_explanations",
  {
    chapterId: text("chapter_id").notNull(),
    medium: text("medium", { enum: MEDIUMS }).notNull(),
    status: text("status", { enum: EXPLANATION_STATUSES }).notNull().default("draft"),
    data: jsonb("data").notNull(),
    source: text("source").notNull().default("gemini"),
    updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.chapterId, t.medium] })],
);

// ---------------------------------------------------------------------------
// Exercises & solutions (book-back, exercises 1.1, 1.2 …) — imported content
// ---------------------------------------------------------------------------

export const PRACTICE_KINDS = ["exercise", "unit", "intext", "bookback", "additional", "misc", "paper"] as const;
export const PRACTICE_STATES = ["done", "help", "right", "wrong"] as const;
export type PracticeState = (typeof PRACTICE_STATES)[number];

/**
 * A textbook chapter as the solutions are organised (which can differ from the
 * app's condensed chapter list). `appChapterId` links it to the app chapter so
 * the lesson screen can show its exercises.
 */
export const practiceChapters = pgTable(
  "practice_chapters",
  {
    id: serial("id").primaryKey(),
    /** subject|medium|term|folder — unique per book chapter. */
    key: text("key").notNull().unique(),
    standard: smallint("standard").notNull(),
    subjectId: text("subject_id").notNull(),
    /** Null for Tamil and English, which have one language. */
    medium: text("medium", { enum: MEDIUMS }),
    /** History / Geography / Bio-Botany … when one subject has several books. */
    book: text("book"),
    term: smallint("term"),
    number: smallint("number").notNull(),
    title: text("title").notNull(),
    appChapterId: text("app_chapter_id"),
    appChapterManual: boolean("app_chapter_manual").notNull().default(false),
    status: text("status", { enum: EXPLANATION_STATUSES }).notNull().default("draft"),
    position: integer("position").notNull().default(0),
  },
  (t) => [index("practice_chapters_subject").on(t.subjectId, t.medium), index("practice_chapters_app").on(t.appChapterId)],
);

/** One page of questions: Exercise 1.1, Unit Exercise, Book-back questions … */
export const practiceSets = pgTable(
  "practice_sets",
  {
    id: serial("id").primaryKey(),
    chapterId: integer("chapter_id")
      .notNull()
      .references(() => practiceChapters.id, { onDelete: "cascade" }),
    kind: text("kind", { enum: PRACTICE_KINDS }).notNull(),
    number: text("number").notNull().default(""),
    title: text("title").notNull(),
    position: integer("position").notNull().default(0),
    itemCount: integer("item_count").notNull().default(0),
    mcqCount: integer("mcq_count").notNull().default(0),
    /** The questions and answers (JSON) in file storage. */
    storageKey: text("storage_key").notNull(),
    contentHash: text("content_hash").notNull(),
    sourcePath: text("source_path").notNull().unique(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("practice_sets_chapter").on(t.chapterId)],
);

/** How a student did on each question: solved, needs help, or right/wrong for multiple choice. */
export const practiceProgress = pgTable(
  "practice_progress",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    setId: integer("set_id")
      .notNull()
      .references(() => practiceSets.id, { onDelete: "cascade" }),
    item: smallint("item").notNull(),
    state: text("state", { enum: PRACTICE_STATES }).notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.setId, t.item] })],
);

/** One chapter quiz a student finished: 10 multiple-choice questions drawn from the chapter's exercises. */
export const quizAttempts = pgTable(
  "quiz_attempts",
  {
    id: serial("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** The app chapter (e.g. c10-math-ch3). */
    chapterId: text("chapter_id").notNull(),
    medium: text("medium", { enum: MEDIUMS }),
    total: smallint("total").notNull(),
    correct: smallint("correct").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("quiz_attempts_user_chapter").on(t.userId, t.chapterId)],
);

// ---------------------------------------------------------------------------
// Pop quizzes during videos (Phase 4)
// ---------------------------------------------------------------------------

/** An MCQ attached to a video at a specific playback timestamp (in seconds). */
export const videoPopQuestions = pgTable(
  "video_pop_questions",
  {
    id: serial("id").primaryKey(),
    videoId: integer("video_id")
      .notNull()
      .references(() => videos.id, { onDelete: "cascade" }),
    chapterId: text("chapter_id").notNull(),
    atSeconds: integer("at_seconds").notNull(),
    question: text("question").notNull(),
    options: jsonb("options").notNull(),
    answer: text("answer").notNull(),
    explanation: text("explanation").notNull().default(""),
    sourceSetId: integer("source_set_id").references(() => practiceSets.id, { onDelete: "set null" }),
    sourceItem: smallint("source_item"),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    check("video_pop_questions_at_seconds", sql`${t.atSeconds} >= 0`),
    index("video_pop_questions_video_idx").on(t.videoId, t.atSeconds),
    index("video_pop_questions_chapter_idx").on(t.chapterId),
  ],
);

/** One student's answer to a video pop-quiz question. */
export const videoPopAnswers = pgTable(
  "video_pop_answers",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    questionId: integer("question_id")
      .notNull()
      .references(() => videoPopQuestions.id, { onDelete: "cascade" }),
    selectedKey: text("selected_key").notNull(),
    right: boolean("right").notNull(),
    answeredAt: timestamp("answered_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    primaryKey({ columns: [t.userId, t.questionId] }),
    index("video_pop_answers_question_idx").on(t.questionId),
  ],
);

// ---------------------------------------------------------------------------
// Assignments and marks (Phase 5)
// ---------------------------------------------------------------------------

/** One question as the student sees it; MCQs are copied in when the assignment is made, so later content edits don't change it. */
export type AssignmentQuestion =
  | { readonly kind: "mcq"; readonly q: string; readonly options: readonly { key: string; text: string }[]; readonly answer: string }
  | { readonly kind: "short"; readonly q: string; readonly marks: number };

/** Work a teacher sets for one class (and medium) on one chapter. */
export const assignments = pgTable(
  "assignments",
  {
    id: serial("id").primaryKey(),
    standard: smallint("standard").notNull(),
    /** Null: every student of the class (language subjects are the same in both mediums). */
    medium: text("medium", { enum: MEDIUMS }),
    chapterId: text("chapter_id").notNull(),
    title: text("title").notNull(),
    dueAt: timestamp("due_at", { withTimezone: true }).notNull(),
    questions: jsonb("questions").$type<AssignmentQuestion[]>().notNull(),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("assignments_standard_idx").on(t.standard, t.dueAt)],
);

/** A student's one submission. MCQs are marked on submit; short answers wait for the teacher (`shortMarks` null). */
export const assignmentSubmissions = pgTable(
  "assignment_submissions",
  {
    id: serial("id").primaryKey(),
    assignmentId: integer("assignment_id")
      .notNull()
      .references(() => assignments.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** One entry per question: the option key or the written answer. */
    answers: jsonb("answers").$type<string[]>().notNull(),
    mcqCorrect: smallint("mcq_correct").notNull(),
    /** Marks per question (null for MCQs), set when the teacher marks it. */
    shortMarks: jsonb("short_marks").$type<(number | null)[]>(),
    comment: text("comment"),
    submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
    markedAt: timestamp("marked_at", { withTimezone: true }),
  },
  (t) => [unique("assignment_submissions_once").on(t.assignmentId, t.userId), index("assignment_submissions_user_idx").on(t.userId)],
);

// ---------------------------------------------------------------------------
// AI tutor
// ---------------------------------------------------------------------------

/** Messages each user sent to the AI tutor per day (India time), for the free daily limit. */
export const tutorUsage = pgTable(
  "tutor_usage",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    day: text("day").notNull(),
    count: integer("count").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.userId, t.day] })],
);
