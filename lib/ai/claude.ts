import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import type { z } from "zod";

/** Student-facing AI feedback (mock analyses, weekly plans) runs on Claude Haiku. */
export const AI_MODEL = "claude-haiku-5-5";

let client: Anthropic | null = null;

export function isAiConfigured() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

/**
 * One structured-output call; throws when Claude refuses, runs out of tokens or returns unparseable JSON.
 * `onTokens` gets the input + output tokens first, so failed answers count towards the weekly limit too.
 */
export async function generateStructured<Schema extends z.ZodType>(schema: Schema, system: string, prompt: string, onTokens: (tokens: number) => Promise<void>): Promise<z.infer<Schema>> {
  client ??= new Anthropic();
  const format = zodOutputFormat(schema);
  const response = await client.messages.create({
    model: AI_MODEL,
    max_tokens: 16000,
    system,
    messages: [{ role: "user", content: prompt }],
    output_config: { format },
  });
  await onTokens(response.usage.input_tokens + response.usage.output_tokens);
  if (response.stop_reason === "refusal") throw new Error(`Claude declined (${response.stop_details?.category ?? "unknown"})`);
  if (response.stop_reason === "max_tokens") throw new Error("Claude response hit max_tokens");
  const parsed = schema.safeParse(parseJson(response.content.map((block) => block.type === "text" ? block.text : "").join("")));
  if (!parsed.success) throw new Error("Claude response did not match the schema");
  return parsed.data;
}

function parseJson(text: string): unknown {
  try { return JSON.parse(text); } catch { return null; }
}

/** Short, non-secret error text for the `error` column. */
export function aiErrorMessage(error: unknown) {
  if (error instanceof Anthropic.APIError) return `Anthropic ${error.status ?? "error"}: ${error.message}`.slice(0, 500);
  return (error instanceof Error ? error.message : String(error)).slice(0, 500);
}
