// Accessible accordion using native <details>, no client JS needed.
export default function Faq({ items }) {
  return (
    <div className="space-y-4">
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-xl border border-border bg-card p-5 transition-smooth open:shadow-soft"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="text-xl text-primary transition-smooth group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-foreground/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
