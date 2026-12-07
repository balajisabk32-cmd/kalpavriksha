import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
import { NOT_FOUND_COPY } from "@/app/not-found";
import { PRIVACY_COPY } from "@/app/privacy/privacy-view";
import { COPY as SIGN_IN_COPY } from "@/app/sign-in/sign-in-form";
import { HOME_COPY } from "@/components/landing/home-copy";
import { COPY as LEARNER_CARD_COPY } from "@/components/learner-card";
import { SWITCHER_COPY } from "@/components/standard-switcher-modal";
import { SETUP_COPY } from "@/lib/bands";
import { COPY as APP_COPY } from "@/lib/i18n";
import { COPY as STUDENT_ASSIGN_COPY } from "@/modules/assignments/student-assignments";
import { GK_COPY } from "@/modules/gk-songs/content";
import { GROW_COPY } from "@/modules/grow/content";
import { COPY as EXPLANATION_COPY } from "@/modules/learn/explanation-view";
import { COPY as HINTED_COPY } from "@/modules/learn/hinted-question";
import { COPY as CLASSROOM_COPY } from "@/modules/learn/interactive-chapter-classroom";
import { COPY as LESSON_MEDIA_COPY } from "@/modules/learn/lesson-media";
import { LEARN_COPY } from "@/modules/learn/lessons";
import { COPY as LIFE_LINK_COPY } from "@/modules/learn/life-link-card";
import { COPY as POP_EDITOR_COPY } from "@/modules/learn/pop-quiz-editor";
import { COPY as REVIEW_HUB_COPY } from "@/modules/learn/review-hub";
import { COPY as SENIOR_COPY } from "@/modules/learn/senior-digital-learning";
import { COPY as CHAPTER_QUIZ_COPY } from "@/modules/practice/chapter-quiz";
import { PRACTICE_COPY } from "@/modules/practice/practice-screen";
import { STAFF_COPY } from "@/modules/staff/copy";
import { COPY as EXPLAIN_EDITOR_COPY } from "@/modules/staff/explain-editor";
import { COPY as PRACTICE_ADMIN_COPY } from "@/modules/staff/practice-admin";

const TAMIL_RE = /[\u0B80-\u0BFF]/;
const LATIN_RE = /[A-Za-z]/;

/** Short list of allowed Latin-only tokens in Tamil UI strings (brand, units, math variables). */
const ALLOWED_LATIN =
  /\b(?:Kalpavriksha|Samacheer Kalvi|MCQs?|PDF|Excel|YouTube|XP|Q\s*&\s*A|OK|A-Z|a-z|0-9|mm:ss|Class|MB|KB|GB|km|cm|mm|kg|mg|ml)\b|(?<![A-Za-z])[xyz](?![A-Za-z])/gi;

function checkTamilString(path: string, enVal: string, taVal: string, errors: string[]) {
  if (enVal.trim() === "" && taVal.trim() === "") return;
  if (taVal.trim() === "") {
    errors.push(`${path}: empty Tamil value`);
    return;
  }
  if (!TAMIL_RE.test(taVal)) {
    const stripped = taVal.replace(ALLOWED_LATIN, "").trim();
    if (LATIN_RE.test(stripped)) {
      errors.push(`${path}: Tamil value appears to be English ("${taVal}")`);
    }
  }
}

function compareTrees(path: string, enNode: unknown, taNode: unknown, errors: string[]) {
  if (typeof enNode === "string" && typeof taNode === "string") {
    checkTamilString(path, enNode, taNode, errors);
    return;
  }
  if (typeof enNode === "function" && typeof taNode === "function") {
    const args = Array.from({ length: enNode.length }, () => "தமிழ்");
    let taOut = "";
    let enOut = "";
    try {
      taOut = String((taNode as (...a: unknown[]) => unknown)(...args));
      enOut = String((enNode as (...a: unknown[]) => unknown)(...args));
      if (taOut.includes("NaN") || taOut.includes("undefined")) {
        const numArgs = Array.from({ length: enNode.length }, () => 2);
        taOut = String((taNode as (...a: unknown[]) => unknown)(...numArgs));
        enOut = String((enNode as (...a: unknown[]) => unknown)(...numArgs));
      }
    } catch {
      const numArgs = Array.from({ length: enNode.length }, () => 2);
      taOut = String((taNode as (...a: unknown[]) => unknown)(...numArgs));
      enOut = String((enNode as (...a: unknown[]) => unknown)(...numArgs));
    }
    checkTamilString(`${path}()`, enOut, taOut, errors);
    return;
  }
  if (Array.isArray(enNode) && Array.isArray(taNode)) {
    if (enNode.length !== taNode.length) {
      errors.push(`${path}: array length mismatch (en=${enNode.length}, ta=${taNode.length})`);
    }
    const len = Math.min(enNode.length, taNode.length);
    for (let i = 0; i < len; i++) {
      compareTrees(`${path}[${i}]`, enNode[i], taNode[i], errors);
    }
    return;
  }
  if (enNode && taNode && typeof enNode === "object" && typeof taNode === "object") {
    const enObj = enNode as Record<string, unknown>;
    const taObj = taNode as Record<string, unknown>;
    const enKeys = new Set(Object.keys(enObj));
    const taKeys = new Set(Object.keys(taObj));
    for (const k of enKeys) {
      if (!taKeys.has(k)) errors.push(`${path}.${k}: missing in ta`);
      else compareTrees(`${path}.${k}`, enObj[k], taObj[k], errors);
    }
    for (const k of taKeys) {
      if (!enKeys.has(k)) errors.push(`${path}.${k}: missing in en`);
    }
    return;
  }
  if (typeof enNode !== typeof taNode) {
    errors.push(`${path}: type mismatch (en=${typeof enNode}, ta=${typeof taNode})`);
  }
}

const SUITES: [string, { en: unknown; ta: unknown }][] = [
  ["APP_COPY", APP_COPY],
  ["HOME_COPY", HOME_COPY],
  ["NOT_FOUND_COPY", NOT_FOUND_COPY],
  ["PRIVACY_COPY", PRIVACY_COPY],
  ["SETUP_COPY", SETUP_COPY],
  ["SWITCHER_COPY", SWITCHER_COPY],
  ["SIGN_IN_COPY", SIGN_IN_COPY],
  ["LEARNER_CARD_COPY", LEARNER_CARD_COPY],
  ["STUDENT_ASSIGN_COPY", STUDENT_ASSIGN_COPY],
  ["STAFF_COPY", STAFF_COPY],
  ["EXPLAIN_EDITOR_COPY", EXPLAIN_EDITOR_COPY],
  ["PRACTICE_ADMIN_COPY", PRACTICE_ADMIN_COPY],
  ["LEARN_COPY", LEARN_COPY],
  ["EXPLANATION_COPY", EXPLANATION_COPY],
  ["HINTED_COPY", HINTED_COPY],
  ["CLASSROOM_COPY", CLASSROOM_COPY],
  ["LESSON_MEDIA_COPY", LESSON_MEDIA_COPY],
  ["LIFE_LINK_COPY", LIFE_LINK_COPY],
  ["POP_EDITOR_COPY", POP_EDITOR_COPY],
  ["REVIEW_HUB_COPY", REVIEW_HUB_COPY],
  ["SENIOR_COPY", SENIOR_COPY],
  ["PRACTICE_COPY", PRACTICE_COPY],
  ["CHAPTER_QUIZ_COPY", CHAPTER_QUIZ_COPY],
  ["GK_COPY", GK_COPY],
  ["GROW_COPY", GROW_COPY],
];

describe("Tamil localization completeness", () => {
  for (const [name, suite] of SUITES) {
    it(`${name} has matching keys and natural Tamil text`, () => {
      const errors: string[] = [];
      compareTrees(name, suite.en, suite.ta, errors);
      expect(errors).toEqual([]);
    });
  }
});
