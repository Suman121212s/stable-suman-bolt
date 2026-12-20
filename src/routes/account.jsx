import { createFileRoute } from "@tanstack/react-router";
import { Loader2, LogOut, User } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";

// A simple signed-in landing spot: shows the account email and a sign-out button.
function AccountPage() {
  const { user, isLoadingAuth, logout } = useAuth();

  if (isLoadingAuth) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-muted-foreground">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <User className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight">You're signed out</h1>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to view your account.</p>
        <Button asChild className="mt-6 h-12 px-8">
          <Link to="/login">Sign in</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md px-4 py-24">
      <div className="rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-sm">
        <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
          <User className="h-7 w-7 text-primary-foreground" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Your account</h1>
        <p className="mt-2 break-all text-sm text-muted-foreground">{user.email}</p>
        <Button variant="outline" className="mt-8 h-12 w-full" onClick={() => logout()}>
          <LogOut className="mr-2 h-4 w-4" aria-hidden="true" />
          Sign out
        </Button>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/account")({
  component: AccountPage,
});
