import { useQuery } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { LearnFrame } from "@/components/learn/learn-frame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { isAdminQueryOptions, sessionQueryOptions } from "@/lib/learner";
import { loginDestination } from "@/lib/login-destination";
import { resendSignupConfirmation, sendPasswordReset } from "@/lib/password-recovery";

export function AuthPage({ redirect }: { redirect: string | undefined }) {
  const router = useRouter();
  const { data: learner } = useQuery(sessionQueryOptions);
  const { data: isAdmin, isPending: checkingRole } = useQuery({ ...isAdminQueryOptions, enabled: Boolean(learner) });
  const [mode, setMode] = useState<"signin" | "signup" | "forgot" | "confirm">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (learner && !checkingRole) router.history.replace(loginDestination(redirect, isAdmin === true));
  }, [learner, redirect, router, checkingRole, isAdmin]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === "confirm") {
        await resendSignupConfirmation(email, window.location.origin);
        setNotice("If your account needs confirmation, you'll receive a new link. Check your inbox and spam folder, then open the link to confirm your email.");
      } else if (mode === "forgot") {
        await sendPasswordReset(email, window.location.origin);
        setNotice("If an account exists for this email, you'll receive a password reset link. Check your inbox and spam folder.");
      } else if (mode === "signin") {
        const { error: failure } = await supabase.auth.signInWithPassword({ email, password });
        if (failure) setError(failure.code === "email_not_confirmed" ? "Confirm your email before signing in. Use Resend confirmation email below to request a new link." : "That email and password don't match. Please try again.");
      } else {
        const { data, error: failure } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth`, data: { full_name: name.trim() } },
        });
        if (failure) setError(failure.message);
        else if (!data.session) setNotice("Almost there — open the link we emailed you to confirm your account.");
      }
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
          <p className="site-kicker"><span /> NEURA ACCOUNT</p>
          <h1 className="site-display">{mode === "confirm" ? "Confirm your email." : mode === "forgot" ? "Forgot password?" : mode === "signin" ? "Welcome back." : "Create your account."}</h1>
          <p className="learn-auth__lead">{mode === "confirm" ? "Request a new account confirmation link." : mode === "forgot" ? "Enter your account email to receive a password reset link." : "Enrol in courses and pick up exactly where you left off."}</p>

          <form onSubmit={submit} className="learn-auth__form">
            {mode === "signup" && (
              <div>
                <Label htmlFor="auth-name">Your name</Label>
                <Input id="auth-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required maxLength={80} />
              </div>
            )}
            <div>
              <Label htmlFor="auth-email">Email</Label>
              <Input id="auth-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            </div>
            {(mode === "signin" || mode === "signup") && <div>
              <Label htmlFor="auth-password">Password</Label>
              <Input id="auth-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} required minLength={8} />
            </div>}
            {mode === "signin" && <Button type="button" variant="link" className="justify-self-start px-0" disabled={busy} onClick={() => { setMode("forgot"); setError(null); setNotice(null); }}>Forgot password?</Button>}
            {error && <p className="learn-auth__error" role="alert">{error}</p>}
            {notice && <p className="learn-auth__notice" role="status">{notice}</p>}
            <Button type="submit" size="lg" disabled={busy}>{busy ? "Please wait…" : mode === "confirm" ? "Send confirmation link" : mode === "forgot" ? "Send reset link" : mode === "signin" ? "Sign in" : "Create account"}</Button>
          </form>

          {(mode === "signin" || mode === "signup") && <Button variant="link" type="button" disabled={busy} onClick={() => { setMode("confirm"); setError(null); setNotice(null); }}>Resend confirmation email</Button>}

          <p className="learn-auth__switch">
            {mode === "signin" ? "New to NEURA?" : mode === "signup" ? "Already have an account?" : "Remember your password?"}{" "}
            <Button variant="link" type="button" disabled={busy} onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(null); setNotice(null); }}>
              {mode === "signin" ? "Create an account" : "Back to sign in"}
            </Button>
          </p>
        </div>
      </section>
    </LearnFrame>
  );
}
