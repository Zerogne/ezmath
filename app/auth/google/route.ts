import { NextResponse } from "next/server";
import { safeNextPath } from "@/lib/auth/safe-next";
import { authOrigin } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = authOrigin(request);
  // The PKCE code verifier cookie is set on the host that starts the flow, so start it on the canonical host:
  // otherwise the callback lands on a different domain that has no verifier and the code exchange fails.
  if (url.origin !== origin) return NextResponse.redirect(new URL(`${url.pathname}${url.search}`, origin));
  const requestedNext = url.searchParams.get("next");
  const requestedRole = url.searchParams.get("role");
  if (requestedRole === "teacher") return NextResponse.redirect(new URL("/register", origin));
  const next = safeNextPath(requestedNext) ?? (requestedRole ? "/dashboard" : "");
  const callback = new URL("/auth/callback", origin);
  if (next) callback.searchParams.set("next", next);
  if (!isSupabaseConfigured()) return NextResponse.redirect(`${origin}/login?error=not-configured`);
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: callback.toString(), queryParams: { prompt: "select_account" } } });
  if (error || !data.url) return NextResponse.redirect(`${origin}/login?error=oauth`);
  return NextResponse.redirect(data.url);
}
