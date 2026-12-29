import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const candidate = next ? new URL(next, request.url) : new URL("/app", request.url);
  const destination =
    next && next.startsWith("/") && !next.startsWith("//") && candidate.origin === request.nextUrl.origin
      ? candidate
      : new URL("/app", request.url);

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(destination);
  }

  return NextResponse.redirect(new URL("/login?error=auth_callback", request.url));
}
