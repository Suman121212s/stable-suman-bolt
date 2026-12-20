import { Lock, Mail, User, UserPlus } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const PASSWORD_RULES = [
  { label: "At least 8 characters", test: (pw) => pw.length >= 8 },
  { label: "One uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
  { label: "One lowercase letter", test: (pw) => /[a-z]/.test(pw) },
  { label: "One number", test: (pw) => /[0-9]/.test(pw) },
];

const FIELD =
  "h-12 rounded-none border-[#8d6346]/60 bg-[#2e1820] pl-10 text-[15px] text-[#fffaf2] placeholder:text-[#8d6346] transition-colors focus-visible:border-[#c6f91f] focus-visible:ring-1 focus-visible:ring-[#c6f91f]";
const LABEL = "font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#ddf45b]";

function PasswordRequirements({ password }) {
  return (
    <ul
      id="register-password-requirements"
      className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 border border-[#8d6346]/40 bg-[#2e1820]/60 p-3 font-mono text-[10px] tracking-[0.06em]"
    >
      {PASSWORD_RULES.map((rule) => {
        const met = rule.test(password);
        return (
          <li
            key={rule.label}
            className={met ? "text-[#c6f91f]" : "text-[#c49f83]"}
          >
            <span className="mr-1.5">{met ? "✓" : "○"}</span>
            {rule.label}
          </li>
        );
      })}
    </ul>
  );
}

export function RegisterPage() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [step, setStep] = useState("form");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function register(e) {
    e.preventDefault();
    setError("");
    if (!PASSWORD_RULES.every((rule) => rule.test(password))) {
      setError("Please meet all password requirements.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setBusy(true);
    const { data, error: err } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName.trim() } },
    });
    setBusy(false);
    if (err) {
      setError(err.message || "Registration failed");
      return;
    }
    // Confirmation may be off; save the profile row whenever we have a user.
    if (data?.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        id: data.user.id,
        email,
        full_name: fullName.trim() || null,
      });
      if (profileError && profileError.code !== "23505") {
        setError(profileError.message || "Account created, but we could not save your profile.");
        setBusy(false);
        return;
      }
    }
    setStep("check_email");
  }

  if (step === "check_email") {
    return (
      <AuthLayout
        icon={UserPlus}
        title="Check your email"
        subtitle="Confirm your address to finish creating the account"
      >
        <p className="border-l-2 border-[#c6f91f] bg-[#2e1820] px-4 py-3 text-sm leading-relaxed text-[#e6d5c3]">
          We sent a confirmation link to{" "}
          <span className="font-medium text-[#fffaf2]">{email}</span>. Follow it, then sign in.
        </p>
        <AuthLink
          to="/login"
          className="bevel mt-6 inline-flex h-12 w-full items-center justify-center bg-[#ff6e00] font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#fffaf2] transition-all hover:bg-[#c6f91f] hover:text-[#4c2b36]"
        >
          Sign in →
        </AuthLink>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout icon={UserPlus} title="Create your account" subtitle="Sign up to get started">
      <AuthError>{error}</AuthError>
      <form onSubmit={register} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="register-name" className={LABEL}>
            Full name
          </Label>
          <div className="relative">
            <User
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="register-name"
              type="text"
              autoComplete="name"
              placeholder="Alex Moreau"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={FIELD}
              disabled={busy}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-email" className={LABEL}>
            Email
          </Label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={FIELD}
              disabled={busy}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-password" className={LABEL}>
            Password
          </Label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="register-password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={FIELD}
              disabled={busy}
              aria-describedby="register-password-requirements"
              required
            />
          </div>
          <PasswordRequirements password={password} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-confirm" className={LABEL}>
            Confirm password
          </Label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff6e00]"
              aria-hidden="true"
            />
            <Input
              id="register-confirm"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className={FIELD}
              disabled={busy}
              required
            />
          </div>
        </div>

        <SubmitButton busy={busy} busyLabel="Creating account...">
          Create account
        </SubmitButton>
      </form>

      <p className="mt-6 border-t border-[#8d6346]/30 pt-5 text-center text-sm text-[#e6d5c3]">
        Already have an account?{" "}
        <AuthLink
          to="/login"
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c6f91f] transition-colors hover:text-[#ff6e00]"
        >
          Log in
        </AuthLink>
      </p>
    </AuthLayout>
  );
}