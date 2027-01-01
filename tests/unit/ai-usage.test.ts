import { beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({ tokens: null as number | null, error: null as { code: string } | null, row: null as Record<string, unknown> | null, writes: 0, rpc: [] as unknown[] }));

vi.mock("@/lib/supabase/admin", () => ({
  createAdminClient: () => ({
    rpc: async (name: string, args: unknown) => { db.rpc.push([name, args]); return { error: null }; },
    from: (table: string) => {
      const rows: Record<string, unknown> = {
        ai_weekly_usage: db.tokens === null ? null : { tokens: db.tokens },
        test_attempts: { id: "a", user_id: "student", test_id: "t", status: "submitted" },
        tests: { test_type: "full", exam_type: "EYESH" },
        ai_attempt_analyses: db.row,
      };
      const query = { select: () => query, eq: () => query, insert: () => { db.writes++; return query; }, update: () => { db.writes++; return query; }, maybeSingle: async () => ({ data: rows[table], error: table === "ai_weekly_usage" ? db.error : null }) };
      return query;
    },
  }),
}));
vi.mock("@/lib/payments/entitlement", () => ({ hasPaidAccess: async () => true }));
vi.mock("@/lib/ai/claude", () => ({ isAiConfigured: () => true, AI_MODEL: "test", aiErrorMessage: String, generateStructured: vi.fn() }));

import { generateAttemptAnalysis, readAttemptAnalysis } from "@/lib/ai/attempt-analysis";
import { aiLimitReached, recordAiTokens, WEEKLY_AI_TOKENS } from "@/lib/ai/usage";

beforeEach(() => { Object.assign(db, { tokens: null, error: null, row: null, writes: 0, rpc: [] }); });

describe("weekly AI token limit", () => {
  it("is reached only at the limit", async () => {
    expect(await aiLimitReached("student")).toBe(false);
    db.tokens = WEEKLY_AI_TOKENS - 1;
    expect(await aiLimitReached("student")).toBe(false);
    db.tokens = WEEKLY_AI_TOKENS;
    expect(await aiLimitReached("student")).toBe(true);
  });
  it("fails open when usage cannot be read", async () => {
    db.error = { code: "PGRST205" };
    expect(await aiLimitReached("student")).toBe(false);
  });
  it("records tokens for the student's current week", async () => {
    await recordAiTokens("student", 4200);
    expect(db.rpc).toEqual([["add_ai_tokens", { p_user_id: "student", p_week_start: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/), p_tokens: 4200 }]]);
  });
  it("starts no generation over the limit", async () => {
    db.tokens = WEEKLY_AI_TOKENS;
    await generateAttemptAnalysis("student", "a");
    expect(db.writes).toBe(0);
    expect(await readAttemptAnalysis("student", "a")).toEqual({ status: "limited" });
  });
  it("keeps running and finished reports available over the limit", async () => {
    db.tokens = WEEKLY_AI_TOKENS;
    db.row = { status: "pending", updated_at: new Date().toISOString() };
    expect((await readAttemptAnalysis("student", "a")).status).toBe("pending");
    db.row = { status: "ready", updated_at: new Date().toISOString(), content: { summary: "s", strengths: [], weaknesses: [], timeManagement: "t", goalOutlook: "g", nextSteps: [] } };
    expect((await readAttemptAnalysis("student", "a")).status).toBe("ready");
  });
});
