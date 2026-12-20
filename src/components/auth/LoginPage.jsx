import { LogIn, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const FIELD =
  "h-12 rounded-none border-[#8d6346]/60 bg-[#2e1820] pl-10 text-[15px] text-[#fffaf2] placeholder:text-[#8d6346] transition-colors focus-visible:border-[#c6f91f] focus-visible:ring-1 focus-visible:ring-[#c6f91f]";
const LABEL = "font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) {
      setError(err.message || "Invalid email or password");
      setBusy(false);
      return;
    }
    window.location.href = "/";
  }

  return (
    <AuthLayout icon={LogIn} title="Welcome back" subtitle="Log in to your account">
      <AuthError>{error}</AuthError>
      <form onSubmit={submit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="login-email" className={LABEL}>
            Email
          </Label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={FIELD}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password" className={LABEL}>
              Password
            </Label>
            <AuthLink
              to="/forgot-password"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#c6f91f] transition-colors hover:text-[#ff6e00]"
            >
              Forgot password?
            </AuthLink>
          </div>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={FIELD}
              required
            />
          </div>
        </div>

        <SubmitButton busy={busy} busyLabel="Logging in...">
          Log in
        </SubmitButton>
      </form>

      <p className="mt-6 border-t border-[#8d6346]/30 pt-5 text-center text-sm text-[#e6d5c3]">
        Don't have an account?{" "}
        <AuthLink
          to="/register"
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c6f91f] transition-colors hover:text-[#ff6e00]"
        >
          Create one
        </AuthLink>
      </p>
    </AuthLayout>
  );
}