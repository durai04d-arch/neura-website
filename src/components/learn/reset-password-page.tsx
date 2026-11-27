import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { LearnFrame } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { isRecoveryHash, passwordRecoveryQueryOptions, resetRecoveredPassword } from "@/lib/password-recovery";

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: recovery } = useQuery(passwordRecoveryQueryOptions);
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Inspect recovery hashes, but trust only the Auth-confirmed recovery event
    // handled by the root listener, never a manually supplied URL hash.
    const recoveryLink = isRecoveryHash(window.location.hash);
    void supabase.auth.getSession().then(({ error: failure }) => {
      if (failure && recoveryLink) setError("This reset link has expired or is invalid. Request a new one.");
      setReady(true);
    }).catch(() => {
      setError("We couldn't check this reset link. Please try again.");
      setReady(true);
    });
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!recovery) return;
    setBusy(true);
    setError(null);
    try {
      await resetRecoveredPassword(password, confirmation);
      setDone(true);
      setPassword("");
      setConfirmation("");
      await queryClient.cancelQueries();
      queryClient.clear();
      await supabase.auth.signOut();
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <LearnFrame>
      <section className="learn-auth">
        <div className="learn-auth__card">
          <p className="site-kicker"><span /> STUDENT PORTAL</p>
          <h1 className="site-display">{done ? "Password reset." : "Reset password."}</h1>
          {!ready && <p className="learn-auth__lead" role="status">Checking your reset link…</p>}
          {done ? (
            <div className="learn-auth__form">
              <p className="learn-auth__notice" role="status">Your password has been changed. Sign in with your new password.</p>
              <Button onClick={() => navigate({ to: "/auth", replace: true })}>Back to sign in</Button>
            </div>
          ) : ready && recovery ? (
            <form className="learn-auth__form" onSubmit={submit}>
              <div><Label htmlFor="reset-password">New password</Label><Input id="reset-password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} /></div>
              <div><Label htmlFor="reset-confirm">Confirm new password</Label><Input id="reset-confirm" type="password" autoComplete="new-password" required minLength={8} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} /></div>
              {error && <p className="learn-auth__error" role="alert">{error}</p>}
              <Button type="submit" size="lg" disabled={busy}>{busy ? "Saving…" : "Save new password"}</Button>
            </form>
          ) : ready && (
            <div className="learn-auth__form">
              <p className="learn-auth__error" role="alert">{error ?? "Open the password reset link from your email. If it has expired, request a new one."}</p>
              <Button asChild variant="outline"><Link to="/auth">Back to sign in</Link></Button>
            </div>
          )}
        </div>
      </section>
    </LearnFrame>
  );
}