/**
 * k6 load test: simulates ~100 students signing in, opening a lesson, saving
 * progress, and taking a chapter quiz.
 *
 * Usage (local build only — never run against production):
 *   BASE_URL=http://localhost:3000 \
 *   TEST_LOGINS='[{"username":"student1","password":"..."}]' \
 *   k6 run scripts/load-test.js
 *
 * TEST_LOGINS also accepts comma-separated "username:password" pairs.
 */
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 100,
  iterations: 100,
  thresholds: {
    http_req_failed: ["rate<0.05"],
    http_req_duration: ["p(95)<3000"],
  },
};

const BASE_URL = (__ENV.BASE_URL || "http://localhost:3000").replace(/\/+$/, "");
const CHAPTER_ID = __ENV.CHAPTER_ID || "c10-math-ch1";

function parseLogins(raw) {
  if (!raw) return [];
  const trimmed = raw.trim();
  if (trimmed.startsWith("[")) {
    return JSON.parse(trimmed);
  }
  return trimmed
    .split(",")
    .map((pair) => pair.trim())
    .filter(Boolean)
    .map((pair) => {
      const idx = pair.indexOf(":");
      return idx > 0 ? { username: pair.slice(0, idx), password: pair.slice(idx + 1) } : null;
    })
    .filter(Boolean);
}

const LOGINS = parseLogins(__ENV.TEST_LOGINS);

export default function () {
  if (LOGINS.length === 0) {
    throw new Error("Set TEST_LOGINS env var (JSON array or user:pass,user:pass).");
  }
  const cred = LOGINS[(__VU - 1) % LOGINS.length];

  // 1. Load sign-in page and submit the Next.js server-action form
  const signInPage = http.get(`${BASE_URL}/sign-in`);
  check(signInPage, { "sign-in page 200": (r) => r.status === 200 });

  const signedIn = signInPage.submitForm({
    formSelector: "form",
    fields: { username: cred.username, password: cred.password },
  });
  check(signedIn, { "sign-in succeeded": (r) => r.status === 200 || r.status === 303 });

  const me = http.get(`${BASE_URL}/api/auth/me`);
  check(me, { "auth/me 200": (r) => r.status === 200 });

  sleep(0.5);

  // 2. Open learn dashboard & a chapter lesson
  const learn = http.get(`${BASE_URL}/m/learn`);
  check(learn, { "learn page 200": (r) => r.status === 200 });

  const lesson = http.get(`${BASE_URL}/api/lesson/${encodeURIComponent(CHAPTER_ID)}`);
  check(lesson, { "lesson API ok": (r) => r.status === 200 || r.status === 403 });

  sleep(0.5);

  // 3. Save progress
  const prog = http.put(
    `${BASE_URL}/api/progress`,
    JSON.stringify({ xp: 20, lessonsDone: [], activeDays: [], review: {} }),
    { headers: { "Content-Type": "application/json" } },
  );
  check(prog, { "progress saved": (r) => r.status === 204 });

  // 4. Start and submit a chapter quiz (when questions exist)
  const quizStart = http.get(`${BASE_URL}/api/quiz?chapter=${encodeURIComponent(CHAPTER_ID)}&start=1`);
  check(quizStart, { "quiz start ok": (r) => r.status === 200 || r.status === 404 });

  if (quizStart.status === 200) {
    const data = quizStart.json();
    const qs = (data && data.questions) || [];
    if (qs.length > 0) {
      const answers = qs.map((q) => ({
        setId: q.setId,
        item: q.item,
        key: q.options && q.options[0] ? q.options[0].key : "a",
      }));
      const quizSubmit = http.post(
        `${BASE_URL}/api/quiz`,
        JSON.stringify({ chapter: CHAPTER_ID, answers }),
        { headers: { "Content-Type": "application/json" } },
      );
      check(quizSubmit, { "quiz submitted": (r) => r.status === 200 });
    }
  }
}
