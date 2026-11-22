"use client";

import { useState } from "react";
import Link from "@/components/ui/Link";
import { Mail } from "lucide-react";
import Button from "@/components/ui/Button";

// UI only for now: there is no newsletter backend yet, so on submit it
// shows the "pendingMessage" from blog.json instead of storing the email.
export default function Newsletter({ config }) {
  const [done, setDone] = useState(false);

  return (
    <section className="mt-12 border-t border-border pt-10">
      <div className="mb-3 flex items-center gap-2 text-gold">
        <Mail className="h-5 w-5" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider">{config.eyebrow}</span>
      </div>
      <h2 className="mb-3 font-display text-3xl font-semibold text-maroon">{config.heading}</h2>
      <p className="mb-6 text-sm text-muted-foreground">{config.text}</p>

      {done ? (
        <p role="status" className="flex items-start gap-3 py-4 text-foreground">
          <Mail className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          {config.pendingMessage}
        </p>
      ) : (
        <form
          className="max-w-xl space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <div>
            <label htmlFor="newsletter-email" className="mb-2 block text-sm font-medium">
              {config.emailLabel}
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder={config.placeholder}
                className="h-11 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button type="submit" variant="saffron" size="lg">
                {config.submitLabel}
              </Button>
            </div>
          </div>
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-primary" />
            <span>
              {config.consent}{" "}
              <Link href={config.privacyHref} className="text-maroon underline">
                {config.privacyLabel}
              </Link>
            </span>
          </label>
        </form>
      )}
    </section>
  );
}
