import "server-only";
import { reportServerError } from "@/lib/monitoring/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { ulaanbaatarWeekStart } from "@/lib/ulaanbaatar-time";

/**
 * Claude tokens (input + output) one student may use per week, the same on every plan. Resets on Monday,
 * Ulaanbaatar time. An exam report takes about 6,000–9,000 tokens and a weekly plan about 6,000, so this covers about 15 or more exams a week.
 */
export const WEEKLY_AI_TOKENS = 150_000;

/**
 * True when the student has used up this week's tokens. Checked before a generation starts, so the last one
 * may finish slightly over. Fails open: a database problem must not take AI feedback away from paying students.
 */
export async function aiLimitReached(userId: string): Promise<boolean> {
  const { data, error } = await createAdminClient().from("ai_weekly_usage").select("tokens").eq("user_id", userId).eq("week_start", ulaanbaatarWeekStart()).maybeSingle();
  if (error) {
    console.error("AI usage unavailable", { code: error.code });
    return false;
  }
  return (data?.tokens ?? 0) >= WEEKLY_AI_TOKENS;
}

/** Adds one Claude call to the student's week. Never throws: the student still gets the finished report. */
export async function recordAiTokens(userId: string, tokens: number) {
  const { error } = await createAdminClient().rpc("add_ai_tokens", { p_user_id: userId, p_week_start: ulaanbaatarWeekStart(), p_tokens: tokens });
  if (error) await reportServerError(new Error(`AI usage not recorded (${error.code})`), { where: "recordAiTokens" });
}
