import { NextResponse } from "next/server";
import { safeNextPath } from "@/lib/auth/safe-next";
import { authOrigin } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = authOrigin(request);
  const code = url.searchParams.get("code");
  const requestedNext = url.searchParams.get("next");
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && data.user) {
      const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).single();
      const effectiveRole = profile?.role ?? "student";
      const next = safeNextPath(requestedNext) ?? (effectiveRole === "admin" ? "/admin" : effectiveRole === "school_admin" ? "/school" : effectiveRole === "teacher" ? "/teacher" : "/dashboard");
      return NextResponse.redirect(new URL(next, origin));
    }
  }
  return NextResponse.redirect(new URL("/login?error=callback", origin));
}
