"use client";

import { useActionState } from "react";
import { LogIn } from "lucide-react";
import { login } from "@/app/dashboard/actions";

const inputClass =
  "mt-1.5 h-11 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

export default function LoginForm({ labels, next, configured }) {
  const [state, action, pending] = useActionState(login, null);

  if (!configured) {
    return (
      <p role="alert" className="text-sm text-destructive">
        {labels.notConfigured}
      </p>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <label className="block text-sm font-medium">
        {labels.username}
        <input name="username" autoComplete="username" required autoFocus className={inputClass} />
      </label>
      <label className="block text-sm font-medium">
        {labels.password}
        <input name="password" type="password" autoComplete="current-password" required className={inputClass} />
      </label>
      {state?.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="gradient-saffron inline-flex h-11 w-full items-center justify-center gap-2 rounded-md text-sm font-medium text-primary-foreground shadow-glow transition-smooth hover:opacity-95 disabled:opacity-60"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        {pending ? labels.submitting : labels.submit}
      </button>
    </form>
  );
}
