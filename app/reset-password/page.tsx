import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ResetPasswordForm from "./reset-password-form";

export const dynamic = "force-dynamic";

export default async function ResetPasswordPage() {
  const cookieStore = await cookies();
  const recoveryUserId = cookieStore.get("mowbot_password_recovery")?.value;
  if (!recoveryUserId) redirect("/login?error=password_reset_expired");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (error || !userId || recoveryUserId !== userId) {
    redirect("/login?error=password_reset_expired");
  }

  return <ResetPasswordForm />;
}
