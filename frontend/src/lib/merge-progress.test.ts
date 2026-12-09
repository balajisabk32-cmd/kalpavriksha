import { describe, expect, it } from "vitest";
import { EMPTY_PROGRESS, mergeProgress, type Progress } from "./progress";

const base = (over: Partial<Progress>): Progress => ({ ...EMPTY_PROGRESS, ...over });
const review = (due: string, box = 1) => ({ chapterId: "c7-science-ch1", box, due, lapses: 0, lastCorrect: true });

describe("mergeProgress", () => {
  it("keeps everything earned on either device", () => {
    const local = base({ xp: 40, lessonsDone: ["a", "b"], activeDays: ["2026-11-20"], review: { q1: review("2026-11-25", 2) } });
    const remote = base({ xp: 90, lessonsDone: ["b", "c"], activeDays: ["2026-11-18"], quizBest: 80, review: { q1: review("2026-11-21"), q2: review("2026-11-22") } });
    const merged = mergeProgress(local, remote);
    expect(merged.xp).toBe(90);
    expect(merged.quizBest).toBe(80);
    expect([...merged.lessonsDone].sort()).toEqual(["a", "b", "c"]);
    expect(merged.activeDays).toEqual(["2026-11-18", "2026-11-20"]);
    expect(merged.review.q1).toEqual(review("2026-11-25", 2)); // this device's answer wins
    expect(merged.review.q2).toBeDefined();
  });

  it("a new device takes everything from the server", () => {
    const remote = base({ xp: 120, lessonsDone: ["x"] });
    expect(mergeProgress(EMPTY_PROGRESS, remote)).toMatchObject({ xp: 120, lessonsDone: ["x"] });
  });

  it("bookmarks: saved on either device, and an un-save on this device wins", () => {
    const local = base({ bookmarks: { a: false, b: true } });
    const remote = base({ bookmarks: { a: true, c: true } });
    expect(mergeProgress(local, remote).bookmarks).toEqual({ a: false, b: true, c: true });
  });

  it("keeps a deleted activity deleted when another device still has it", () => {
    const a = { id: "a1", area: "sports" as const, title: "Kabaddi", date: "2026-12-01" };
    const remote: Progress = { ...EMPTY_PROGRESS, activities: [a] };
    const local: Progress = { ...EMPTY_PROGRESS, removedActivities: ["a1"] };
    expect(mergeProgress(local, remote).activities).toEqual([]);
    expect(mergeProgress(remote, local).activities).toEqual([]);
  });

  it("brings the last opened lesson to a new device", () => {
    const base = { name: "S", studentId: "u1", avatar: "bird" as const, board: "tn_state", grade: 10 };
    const lastAccessed = { standard: 10, subjectId: "c10-math", chapterId: "c10-math-1", timestamp: "2026-12-01T00:00:00Z" };
    const remote: Progress = { ...EMPTY_PROGRESS, profile: { ...base, lastAccessed } };
    const local: Progress = { ...EMPTY_PROGRESS, profile: base };
    expect(mergeProgress(local, remote).profile?.lastAccessed).toEqual(lastAccessed);
  });
});
