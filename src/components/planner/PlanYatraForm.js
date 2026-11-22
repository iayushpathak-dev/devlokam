"use client";

import { useState } from "react";
import Link from "@/components/ui/Link";
import { Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

const inputClass =
  "mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-ring";

// Form fields come from plan-yatra.json. The AI planner backend is not
// connected yet, so a valid submit shows the configured pending message.
export default function PlanYatraForm({ config, suggestions }) {
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const days = Number(data.days);
    if (String(data.startCity ?? "").trim().length < 2 || !Number.isInteger(days) || days < 1 || days > 14) {
      setError(config.validationError);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <>
      <form onSubmit={onSubmit} className="grid max-w-3xl gap-4 sm:grid-cols-2">
        {config.fields.map((f) => (
          <label key={f.name} className="text-sm font-medium">
            {f.label}
            <input
              name={f.name}
              type={f.type}
              placeholder={f.placeholder}
              maxLength={f.maxLength}
              min={f.min}
              max={f.max}
              defaultValue={f.defaultValue}
              required={f.required}
              className={inputClass}
            />
          </label>
        ))}
        <div className="sm:col-span-2">
          <Button type="submit" variant="saffron" size="lg">
            <Sparkles aria-hidden="true" />
            {config.submitLabel}
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive sm:col-span-2">
            {error}
          </p>
        )}
      </form>

      {submitted && (
        <div role="status" className="mt-10 max-w-3xl rounded-lg border border-border bg-card p-5">
          <p className="text-sm text-foreground/90">{config.pendingMessage}</p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {suggestions.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-sm font-medium text-primary hover:underline">
                  {s.label} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
