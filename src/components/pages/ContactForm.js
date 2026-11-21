"use client";

import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold";

// No backend yet: opens the visitor's email app with the message prefilled.
export default function ContactForm({ config }) {
  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const body = config.fields.map((f) => `${f.label}: ${data[f.name] ?? ""}`).join("\n");
    const params = new URLSearchParams({ subject: config.subject, body });
    window.location.href = `mailto:${config.mailto}?${params.toString().replace(/\+/g, "%20")}`;
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-lg border border-border bg-card p-6 md:grid-cols-2">
      {config.fields.map((field) => (
        <label key={field.name} className={cn("block text-sm", field.fullWidth && "md:col-span-2")}>
          <span className="mb-1 block font-medium text-foreground">{field.label}</span>
          {field.type === "textarea" ? (
            <textarea name={field.name} required={field.required} rows={5} className={inputClass} />
          ) : (
            <input name={field.name} type={field.type} required={field.required} className={inputClass} />
          )}
        </label>
      ))}
      <div className="md:col-span-2">
        <Button type="submit" variant="saffron">
          {config.submitLabel}
        </Button>
      </div>
    </form>
  );
}
