import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ResetPasswordForm from "./reset-password-form";

export const dynamic = "force-dynamic";

export default async function ResetPasswordPage() {
  const cookieStore = await cookies();
  if (cookieStore.get("mowbot_password_recovery")?.value !== "1") {
    redirect("/login?error=password_reset_expired");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) {
    redirect("/login?error=password_reset_expired");
  }

  return <ResetPasswordForm />;
}
