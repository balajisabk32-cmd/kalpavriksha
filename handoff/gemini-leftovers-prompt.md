# Prompt for Gemini: build the rest of Kalpavriksha

Copy everything below the line into Gemini (Gemini CLI or Antigravity, opened on the repo root `kalpavriksha/`).
Before you start: commit or stash the current uncommitted work, so Gemini starts from a clean tree.

---

You are finishing **Kalpavriksha**, a free learning app run by a charitable trust for Tamil Nadu State Board (Samacheer Kalvi) students in Classes 4–12. Users are children, their teachers and the trust's admins. The app is live on Vercel and deploys automatically from `main`.

Your job is to build the features listed under "What to build", one phase at a time, each fully finished, tested and committed before you start the next one.

## Ground rules

1. **Work on a branch.** Run `git checkout -b gemini/leftovers` first. Make one commit per finished item, with a short message saying what it does. **Never push, never commit to `main`, never deploy.** A person reviews the branch.
2. **Read before you write.** This is **Next.js 16**. Its APIs and conventions differ from what you learned in training. Middleware is now `src/proxy.ts`. Before you write Next.js code, read the relevant guide in `frontend/node_modules/next/dist/docs/` and follow any deprecation notices. Copy the patterns from code that already exists in this repo rather than inventing new ones.
3. **Check each step.** From `frontend/`, after each item run:
   `npm run typecheck && npm test && npm run lint && npm run build`
   All four must pass: lint with 0 errors, and every test passing. Add Vitest tests next to the code (`*.test.ts`) for every new server function. Use the embedded test database the existing tests use; see `src/server/quiz.test.ts`.
4. **Database changes:** edit `src/server/db/schema.ts`, then run `npm run db:generate` to create a new migration in `drizzle/`. Never edit an existing migration. Never touch a live database. Leave `DATABASE_URL` unset, so the app uses the local embedded Postgres in `.data/pglite`.
5. **Secrets:** never print, copy, commit or change `.env.local` or any key, token or connection string.
6. **Keep it small.** Make the simplest version that fully works, with no speculative options or abstractions. Don't restyle or rewrite screens that already work. Touch only what the item needs.
7. **Two languages.** Every word a user sees needs English and Tamil. Staff screens take their words from `src/modules/staff/copy.ts` and student screens from the existing copy files (`src/lib/i18n.ts` has the `Locale` type). Write natural Tamil, not transliterated English. Mark any Tamil you are unsure of with `// TODO(ta-check)`.
8. **Privacy (these are children).** Collect no phone numbers, emails or photos. A student's marks are visible only to that student, their teachers and admins. Check the role on the server for every new API route and server action, the way existing routes do (see `src/server/auth/`). Hiding something in the UI is not enough.
9. **When stuck:** if something is unclear or would need an account, a key or a decision from the trust, don't guess. Write it under "Open questions" in `handoff/gemini-report.md` and move on to the next item.

## The app today (read these first)

- Stack: Next.js 16, React 19, TypeScript, Tailwind 4, Drizzle ORM on Postgres (Neon in production, PGlite locally), Zod, ExcelJS, Vitest.
- Plan and history: `docs/platform-build-plan.md`, sections 6 (build order) and 9 (progress). It is behind the code. Trust the code and `git log` over the doc.
- Data model: `src/server/db/schema.ts`.
- Auth, sessions and roles (admin, teacher, student): `src/server/auth/`, `src/proxy.ts`.
- Lessons: `src/modules/learn/`. The YouTube player in `src/modules/learn/lesson-media.tsx` already uses the IFrame API on youtube-nocookie.com, reads `getCurrentTime()` and saves watch progress through `src/server/learning.ts`.
- Chapter quizzes (10 random MCQs, scored and saved): `src/server/quiz.ts`, `src/app/api/quiz/`.
- Exercises and solutions: `src/server/practice.ts`, `src/modules/practice/`.
- Admin area `src/app/admin/`, teacher area `src/app/teacher/`, shared staff UI in `src/modules/staff/`.
- Local run: `npm run db:seed-dev` once (it writes test logins to `.data/dev-logins.txt`), then `npm run dev`.

## What to build, in this order

### 1. Pop quizzes during videos (finishes Phase 4)

- A teacher attaches a question to a video at a time, for example 3:20. They pick an MCQ from the chapter's question bank (the source `buildQuiz` draws from) or type a short MCQ.
- When playback reaches that time, the video pauses and the question shows over it. The student answers, sees right or wrong with the explanation (use `mcqExplanation`), then the video resumes. Seeking past a question doesn't skip it; it shows the next time playback crosses it. A question answered once in a session doesn't show again.
- Answers are saved on the server.
- Teacher pop-quiz editor: on the teacher's view of a lesson, list the chapter's videos, then each video's pop questions with their times. Add, edit, delete.
- The teacher's class page shows each student's pop-quiz score per chapter.
- Done when: a teacher adds a pop question at 0:30, a student signs in, plays the video, it pauses at 0:30, the student answers, and the teacher sees the score.

### 2. Assignments and gradebook (Phase 5)

- A teacher creates an assignment for one of their classes (and medium): title, chapter, due date, and questions. Questions are MCQs from the question bank and/or short answers the teacher types.
- The student sees their open assignments, with due dates, on their dashboard. They answer and submit once. Late submissions are allowed and marked "late".
- MCQs are marked automatically. Short answers go to a **marking queue** where the teacher gives marks and an optional one-line comment.
- **Gradebook:** for each class, a table of students × assignments, plus chapter quiz and pop quiz averages, with an **Excel export** (use ExcelJS, as `src/server/student-import.ts` does).
- The student's **"My marks"** page lists their own scores and teacher comments, and nothing from any other student.
- Done when: one assignment can be set, submitted, marked, and seen in the gradebook, its export and the student's "My marks".

### 3. Full Tamil (Phase 7)

- Find every user-facing string still hard-coded in components and move it into the existing copy files, with `en` and `ta` versions. Keep the existing pattern; don't add an i18n library.
- Add a Vitest test that fails when:
  - a key exists in `en` but not in `ta`, or the reverse;
  - a `ta` value is empty;
  - a `ta` value is English text, meaning it has Latin letters but no Tamil script. Allow a short list of exceptions such as "Kalpavriksha", "MCQ", numbers and units.
- Fix the practice questions that have Tamil text in their English fields. Find them with a script and fix them in the importer (`src/lib/practice-parse.ts`), not by hand in the database.
- Done when: the test passes, and switching to Tamil on every screen (landing, dashboard, lesson, practice, quiz, assignments, marks, admin, teacher) shows no English apart from the allowed list.

### 4. Launch readiness (the parts of Phase 8 that are code)

- **Backups:** add `.github/workflows/backup.yml`, a weekly scheduled GitHub Action that runs `pg_dump` against the secret `DATABASE_URL`. It should gzip the dump and keep it as a workflow artifact with 90-day retention. It must never print the connection string. Explain in `handoff/gemini-report.md` which repository secret a person must add.
- **Privacy notice for parents:** a page at `/privacy` in English and Tamil, linked from the landing page footer and the sign-in page. In plain words, cover:
  - what is collected: name, class, medium, and the username issued by admins; no phone numbers, emails or photos;
  - who can see marks;
  - that YouTube is embedded in privacy-enhanced mode;
  - that archived students are deleted after a period the trust sets;
  - that a parent can ask for deletion sooner, under India's DPDP Act.

  Leave the trust's contact details as a clearly marked placeholder.
- **Load test:** add a `k6` script, `scripts/load-test.js`, that simulates about 100 students signing in, opening a lesson, saving progress and taking a quiz. It takes the base URL and a list of test logins from environment variables. **Don't run it against the live site.** Only run it against `npm run build && npm start` locally, if at all.
- Done when: the workflow file is valid YAML, `/privacy` renders in both languages and is linked from the landing and sign-in pages, and the k6 script runs locally against the dev logins.

## Not for you (a person does these)

Pointing the trust's domain at Vercel, creating accounts, adding secrets, checking the Tamil with a Tamil teacher, and approving explanations. List anything else in this category that you run into in your report.

The 235 missing Class 12 exercise pages are a separate job with their own instructions in `handoff/antigravity-prompt.md`. Don't do them in this run.

## When you finish

Write `handoff/gemini-report.md` with:

- each item: done or not done, its commits, the new routes and tables, and how to try it locally (which dev login, which URL);
- the output of the final `typecheck && test && lint && build` run;
- open questions, and anything a person must do before merging.
