import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const FIELD =
  "h-12 rounded-none border-[#8d6346]/60 bg-[#2e1820] pl-10 text-[15px] text-[#fffaf2] placeholder:text-[#8d6346] transition-colors focus-visible:border-[#c6f91f] focus-visible:ring-1 focus-visible:ring-[#c6f91f]";
const LABEL = "font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]";

// The /reset-password page; the reset email links here and Supabase carries the
// recovery token in the URL fragment, which the client picks up automatically.
export function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) {
      setError(err.message || "Failed to reset password");
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <AuthLayout
        icon={Lock}
        title="Password updated"
        subtitle="You can sign in with your new password"
      >
        <p className="border-l-2 border-[#c6f91f] bg-[#2e1820] px-4 py-3 text-sm text-[#e6d5c3]">
          Your credentials have been updated. Use your new password to access the issuance portal.
        </p>
        <Link
          to="/login"
          className="bevel mt-6 inline-flex h-12 w-full items-center justify-center bg-[#ff6e00] font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
        >
          Continue to sign in →
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout icon={Lock} title="New password" subtitle="Enter your new password below">
      <AuthError>{error}</AuthError>
      <form onSubmit={submit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="reset-password" className={LABEL}>
            New password
          </Label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="reset-password"
              type="password"
              autoComplete="new-password"
              autoFocus
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={FIELD}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reset-confirm" className={LABEL}>
            Confirm password
          </Label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="reset-confirm"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={FIELD}
              required
            />
          </div>
        </div>

        <SubmitButton busy={busy} busyLabel="Resetting...">
          Reset password
        </SubmitButton>
      </form>
    </AuthLayout>
  );
}