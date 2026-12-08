# Kalpavriksha — Gemini Leftovers Report

Branch: `gemini/leftovers` (branched from `main` at `5f424cd`; nothing pushed or merged to `main`).

## Summary of Items

### 1. Pop quizzes during videos (Phase 4) — **Done**
- **Commit:** `f1e830f` — `Add pop quizzes during videos and teacher editor`
- **Database tables (`frontend/src/server/db/schema.ts`, migration `frontend/drizzle/0007_third_microbe.sql`):**
  - `video_pop_questions` (`id`, `video_id`, `chapter_id`, `at_seconds`, `question`, `options`, `answer`, `explanation`, `source_set_id`, `source_item`, `created_by`, `created_at`, `updated_at`)
  - `video_pop_answers` (`user_id`, `question_id`, `selected_key`, `right`, `answered_at`)
- **Server & API routes:**
  - `frontend/src/server/pop-quiz.ts` + `frontend/src/server/pop-quiz.test.ts`
  - `chapterQuestionBank` exported from `frontend/src/server/quiz.ts`
  - `GET / POST /api/pop-quiz` (staff only: lists chapter pop questions + chapter MCQ bank; creates pop question)
  - `PATCH / DELETE /api/pop-quiz/[id]` (staff only: edits or deletes a pop question)
  - `POST /api/pop-quiz/answer` (signed-in users: checks answer on the server, saves to `video_pop_answers`, returns `{ right, answer, explanation }`)
  - `GET /api/lesson/[chapterId]` updated to include `popQuestions`
- **UI:**
  - `frontend/src/modules/learn/lesson-media.tsx`: polls YouTube playback time (`getCurrentTime()`), pauses on crossing `atSeconds`, shows MCQ overlay, checks answer on server, displays explanation, resumes on click, skips already-answered questions in the session, and catches forward-seeks on the next playback crossing.
  - `frontend/src/modules/learn/pop-quiz-editor.tsx`: shown to teachers/admins below the chapter video player; lists chapter videos and their pop questions with `mm:ss` timestamps, supports picking from the chapter's MCQ bank or writing a custom MCQ, editing, and deleting.
  - `frontend/src/app/teacher/class/[standard]/page.tsx` & `frontend/src/modules/staff/students-list.tsx`: displays each student's per-chapter pop-quiz score (`correct/total` and `%`).
- **Try it locally:**
  1. Run `npm run db:migrate` and `npm run db:seed-dev` in `frontend/` (dev logins are written to `frontend/.data/dev-logins.txt`).
  2. Sign in as the teacher dev login, open `/teacher` → **Open lessons** for a class → open a chapter with a video → add a pop question at `0:30`.
  3. Sign in as a student in that class, open `/m/learn`, play the video past `0:30`, answer the question, and check `/teacher/class/<standard>` as the teacher.

### 2. Assignments and gradebook (Phase 5) — **Done**
- **Commit:** `7a604ef` — `Add assignments, marking queue, gradebook, and student marks`
- **Database tables (`frontend/src/server/db/schema.ts`, migration `frontend/drizzle/0006_lame_maximus.sql`):**
  - `assignments` (`id`, `standard`, `medium`, `chapter_id`, `title`, `due_at`, `questions`, `created_by`, `created_at`)
  - `assignment_submissions` (`id`, `assignment_id`, `user_id`, `answers`, `mcq_correct`, `short_marks`, `comment`, `submitted_at`, `marked_at`)
- **Server & API routes:**
  - `frontend/src/server/assignments.ts` + `frontend/src/server/assignments.test.ts` (includes `popQuizAverage` in `gradebook` and `gradebookXlsx`)
  - `GET /api/teacher/gradebook/[standard]` (staff only: Excel `.xlsx` export via ExcelJS)
  - Server actions in `frontend/src/app/teacher/actions.ts` and `frontend/src/app/assignments/actions.ts`
- **Pages & UI:**
  - Teacher: `/teacher/class/[standard]/assignments`, `/teacher/assignments/[id]` (marking queue with marks and optional comment), `/teacher/class/[standard]/gradebook` (students × assignments, assignment average, chapter quiz average, pop quiz average, and Excel download).
  - Student: `/assignments` (open assignments to do + "My marks" with scores and teacher comments, scoped strictly to the signed-in student) and `/assignments/[id]` (submit once; late submissions allowed and marked late), linked from the header in `ModuleShell` and the learn dashboard.
- **Try it locally:**
  1. Sign in as teacher → `/teacher/class/10/assignments` → create an assignment with MCQs and a short-answer question.
  2. Sign in as a Class 10 student → `/assignments` → open and submit the assignment.
  3. Sign in as teacher → `/teacher/assignments/<id>` to mark the short answer, then view `/teacher/class/10/gradebook` and download the Excel export.
  4. Sign in as the student → `/assignments` to see the score and teacher comment under **My marks**.

### 3. Full Tamil (Phase 7) — **Done (with note on scraped content)**
- **Commit:** `78e6af6` — `Add full Tamil copy tests and localize remaining UI strings`
- **What changed:**
  - Exported `COPY` objects across all 25 UI copy suites and localized remaining hard-coded strings in `frontend/src/components/standard-switcher-modal.tsx` and `frontend/src/app/not-found.tsx`.
  - Added `frontend/src/lib/i18n-copy.test.ts`, which checks all 25 `{ en, ta }` copy suites for:
    - missing keys in either `en` or `ta`,
    - empty `ta` values,
    - `ta` values containing Latin letters without Tamil script (with an explicit allowlist for `"Kalpavriksha"`, `"Samacheer Kalvi"`, `"MCQ"`, `"PDF"`, `"Excel"`, `"YouTube"`, `"XP"`, `"Q & A"`, `"OK"`, `"mm:ss"`, `"Class"`, units, and single-letter math variables `x`, `y`, `z`).
  - Ran a script across all local `content/class-12/english-medium` and `content/class-12/english` markdown files:
    - No English-medium `PracticeItem` questions had Tamil text, except one parenthetical Tamil gloss `(தினை)` in `content/class-12/english-medium/bio-botany/chapter-10-economically-useful-plants-and-entrepreneurial-botany.md` and `Summary in Tamil` notes in `content/class-12/english/*.md`.
    - `.data/pglite` locally has 0 imported practice sets (`practice_chapters` and `practice_sets` are empty), and Classes 4–11 scraped markdown files are not present in this repo.

### 4. Launch readiness (Phase 8 code items) — **Done**
- **Commit:** `5f06f19` — `Add weekly DB backup workflow, /privacy notice, and k6 load test`
- **Files added/updated:**
  - `.github/workflows/backup.yml`: weekly scheduled (`0 2 * * 0` UTC) + `workflow_dispatch` GitHub Action running `pg_dump --no-owner --no-acl` against `secrets.DATABASE_URL` (never printed), gzipping the dump, and uploading it as an artifact with 90-day retention. Validated YAML syntax with `python -c "import yaml; yaml.safe_load(...)"`.
  - `frontend/src/app/privacy/page.tsx` & `frontend/src/app/privacy/privacy-view.tsx` (`/privacy`): bilingual English/Tamil privacy notice for parents covering data collected, who can see marks, YouTube `youtube-nocookie.com` privacy-enhanced mode, archived account retention, DPDP Act deletion rights, and a marked placeholder for the trust's contact details. Linked from the landing page footer (`frontend/src/app/page.tsx`) and sign-in page (`frontend/src/app/sign-in/sign-in-form.tsx`).
  - `frontend/scripts/load-test.js`: `k6` script simulating 100 VUs signing in via `/sign-in`, opening `/m/learn` and `/api/lesson/<chapter>`, saving progress via `PUT /api/progress`, and starting/submitting a chapter quiz via `/api/quiz`. Configured via `BASE_URL`, `TEST_LOGINS`, and `CHAPTER_ID` env vars. Not run against production; `k6` is not installed on this machine, so it was not executed locally.

## Final Verification Output

Run from `frontend/` after the final edit (`npm run typecheck; npm test; npm run lint; npm run build`):

- `npm run typecheck`: **passed** (`next typegen && tsc --noEmit` — Types generated successfully, 0 errors).
- `npm test`: **passed** (`vitest run` — **23 test files passed, 209 tests passed**, 0 failed).
  - Includes `src/server/pop-quiz.test.ts` (2 tests), `src/server/assignments.test.ts` (3 tests), and `src/lib/i18n-copy.test.ts` (25 tests).
- `npm run lint`: **passed** (`eslint` — **0 errors**, 135 warnings).
- `npm run build`: **passed** (`next build` — compiled in 17.6s, TypeScript finished in 42s, 742 static pages generated, all dynamic routes built cleanly including `/privacy`, `/assignments`, `/assignments/[id]`, `/teacher/assignments/[id]`, `/teacher/class/[standard]/assignments`, `/teacher/class/[standard]/gradebook`, `/api/pop-quiz`, `/api/pop-quiz/[id]`, `/api/pop-quiz/answer`, `/api/teacher/gradebook/[standard]`).

## Open Questions & Items for a Person Before Merging

1. **GitHub Actions secret for backups:** Add the repository secret `DATABASE_URL` (the Neon Postgres connection string) in GitHub **Settings → Secrets and variables → Actions** before enabling `.github/workflows/backup.yml`.
2. **Trust contact details on `/privacy`:** Replace the placeholder in `PRIVACY_COPY.en.sections[5]` and `PRIVACY_COPY.ta.sections[5]` in `frontend/src/app/privacy/privacy-view.tsx` with the trust's real contact email, phone number, and office address.
3. **Tamil review:** Have a Tamil teacher review the new Tamil UI strings (especially in `pop-quiz-editor.tsx`, `student-assignments.tsx`, `staff/copy.ts`, `privacy-view.tsx`, `standard-switcher-modal.tsx`, and `not-found.tsx`).
4. **Full Classes 4–11 practice content check:** Only `content/class-12/` exists in this repo. Run a check against the full scraped `content/` folder (or production `practice_sets` storage) to see if any Classes 4–11 English-medium pages have Tamil text that should be stripped in `frontend/src/lib/practice-parse.ts` before re-importing.
5. **Database migrations on Neon:** Before/during deploy, ensure `npm run db:migrate` runs against Neon (already part of `vercel-build` in `frontend/package.json`) so migrations `0006_lame_maximus.sql` and `0007_third_microbe.sql` are applied.
6. **Local `k6` run (optional):** Install `k6` and run `frontend/scripts/load-test.js` against a local `npm run build && npm start` server with `BASE_URL=http://localhost:3000` and `TEST_LOGINS` from `.data/dev-logins.txt`.
