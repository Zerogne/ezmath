import { describe, expect, it } from "vitest";
import { fetchAll, fetchAllIn } from "@/lib/supabase/fetch-all";

/** Like Supabase: at most 1000 rows per request, whatever range is asked for. */
const serve = <T,>(rows: T[], from: number, to: number) => Promise.resolve({ data: rows.slice(from, Math.min(to + 1, from + 1000)), error: null });

describe("fetchAll", () => {
  it("reads past the 1000-row limit", async () => {
    const all = Array.from({ length: 2500 }, (_, index) => index);
    expect((await fetchAll((from, to) => serve(all, from, to))).rows).toEqual(all);
  });
  it("stops after an exactly full last page", async () => {
    const all = Array.from({ length: 2000 }, (_, index) => index);
    expect((await fetchAll((from, to) => serve(all, from, to))).rows).toHaveLength(2000);
  });
});

describe("fetchAllIn", () => {
  it("returns every answer of a large class exactly once", async () => {
    const attempts = Array.from({ length: 330 }, (_, index) => `attempt-${index}`);
    const answers = attempts.flatMap((attempt) => Array.from({ length: 40 }, (_, index) => ({ attempt, index })));
    let longest = 0;
    const rows = await fetchAllIn(attempts, (ids, from, to) => {
      longest = Math.max(longest, ids.length);
      return serve(answers.filter((answer) => ids.includes(answer.attempt)), from, to);
    });
    expect(rows).toEqual(answers);
    expect(longest).toBeLessThanOrEqual(50);
  });
  it("makes no request without ids", async () => {
    expect(await fetchAllIn([], () => { throw new Error("should not run"); })).toEqual([]);
  });
  it("throws instead of returning partial rows", async () => {
    await expect(fetchAllIn(["a"], () => Promise.resolve({ data: null, error: { code: "57014" } }))).rejects.toThrow("57014");
  });
});
