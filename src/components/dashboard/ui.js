// Small shared building blocks for dashboard pages.

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="font-display text-3xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ className = "", children }) {
  return <div className={`rounded-xl border border-border bg-card ${className}`}>{children}</div>;
}

export function EmptyState({ children }) {
  return (
    <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">{children}</div>
  );
}

export const pill = "rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary";
export const primaryButton =
  "gradient-saffron inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90";
export const outlineButton =
  "inline-flex h-9 items-center gap-1.5 rounded-md border border-input bg-background px-3 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary";
