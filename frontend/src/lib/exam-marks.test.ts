import { describe, expect, it } from "vitest";
import {
  EMPTY_PROGRESS,
  addExamMarks,
  examSummaries,
  mergeProgress,
  parseProgress,
  removeExam,
  type ExamMark,
} from "./progress";

const mark = (id: string, exam: string, date: string, score: number, max = 100, subjectId = "maths"): ExamMark => ({
  id,
  exam,
  subjectId,
  subject: subjectId,
  score,
  max,
  date,
});

describe("exam marks", () => {
  it("adds marks without XP and marks the day active", () => {
    const p = addExamMarks(EMPTY_PROGRESS, [mark("a", "Quarterly", "2026-09-20", 80)], "2026-09-25");
    expect(p.marks).toHaveLength(1);
    expect(p.xp).toBe(0);
    expect(p.activeDays).toContain("2026-09-25");
  });

  it("groups by exam, totals the percentage and sorts oldest first", () => {
    const s = examSummaries([
      mark("c", "Half-yearly", "2026-12-10", 45, 50, "science"),
      mark("b", "Half-yearly", "2026-12-10", 90),
      mark("a", "Quarterly", "2026-09-20", 60),
    ]);
    expect(s.map((e) => e.exam)).toEqual(["Quarterly", "Half-yearly"]);
    expect(s[1]!.percent).toBe(90); // 135 / 150
    expect(s[1]!.marks).toHaveLength(2);
  });

  it("removes a whole exam and the delete wins on merge", () => {
    const both = addExamMarks(
      EMPTY_PROGRESS,
      [mark("a", "Quarterly", "2026-09-20", 60), mark("b", "Annual", "2027-03-20", 70)],
      "2027-03-21",
    );
    const local = removeExam(both, "Quarterly", "2026-09-20");
    expect(local.marks.map((m) => m.id)).toEqual(["b"]);
    const merged = mergeProgress(local, both);
    expect(merged.marks.map((m) => m.id)).toEqual(["b"]);
  });

  it("drops invalid marks when parsing", () => {
    const p = parseProgress({
      version: 1,
      marks: [mark("ok", "Unit test", "2026-07-01", 20, 25), mark("bad", "X", "2026-07-01", 30, 25), { id: 1 }],
    });
    expect(p.marks.map((m) => m.id)).toEqual(["ok"]);
  });
});
