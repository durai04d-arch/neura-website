import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const passwordRecoveryQueryOptions = queryOptions({
  queryKey: ["password-recovery"],
  queryFn: () => false,
  staleTime: Infinity,
});

export function isRecoveryHash(hash: string): boolean {
  return new URLSearchParams(hash.replace(/^#/, "")).get("type") === "recovery";
}

export async function sendPasswordReset(email: string, origin: string): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${origin}/reset-password`,
  });
  if (error) throw new Error("We couldn't send the reset email. Please try again in a few minutes.");
}

export async function resendSignupConfirmation(email: string, origin: string): Promise<void> {
  const { error } = await supabase.auth.resend({
    type: "signup",
    email: email.trim(),
    options: { emailRedirectTo: `${origin}/auth` },
  });
  if (error) throw new Error("We couldn't send the confirmation email. Please try again in a few minutes.");
}

export async function resetRecoveredPassword(password: string, confirmation: string): Promise<void> {
  if (password.length < 8) throw new Error("Use at least 8 characters for your new password.");
  if (password !== confirmation) throw new Error("The passwords don't match.");
  // Recovery sessions are exempt from the signed-in current-password requirement.
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw new Error("We couldn't reset your password. Open a new reset email and try again.");
}