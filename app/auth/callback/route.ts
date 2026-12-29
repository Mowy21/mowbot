import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next");
  const flow = request.nextUrl.searchParams.get("flow");
  const candidate = next ? new URL(next, request.url) : new URL("/app", request.url);
  const destination =
    next && next.startsWith("/") && !next.startsWith("//") && candidate.origin === request.nextUrl.origin
      ? candidate
      : new URL("/app", request.url);

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const response = NextResponse.redirect(destination);
      const recoveryUserId = data.session?.user?.id;
      if (flow === "recovery" && destination.pathname === "/reset-password" && recoveryUserId) {
        response.cookies.set("mowbot_password_recovery", recoveryUserId, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          path: "/reset-password",
          maxAge: 10 * 60,
        });
      }
      return response;
    }
  }

  return NextResponse.redirect(new URL("/login?error=auth_callback", request.url));
}
