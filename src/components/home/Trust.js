import Icon from "@/components/ui/Icon";

export default function Trust({ section }) {
  return (
    <section id={section.id} className="relative overflow-hidden bg-background py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(hsl(var(--maroon)) 1px, transparent 1px)", backgroundSize: "32px 32px" }}
      />
      <div className="container relative">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-4 block animate-flicker font-sanskrit text-5xl text-gold" aria-hidden="true">
            {section.symbol}
          </span>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">{section.eyebrow}</p>
          <h2 className="mb-5 font-display text-4xl font-semibold text-maroon md:text-5xl">{section.title}</h2>
          <p className="text-lg leading-relaxed text-foreground/75">{section.subtitle}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {section.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-smooth hover:shadow-card"
            >
              <div className="gradient-gold mb-4 flex h-12 w-12 items-center justify-center rounded-xl shadow-gold">
                <Icon name={item.icon} className="h-6 w-6 text-maroon" />
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold text-maroon">{item.title}</h3>
              <p className="text-sm leading-relaxed text-foreground/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
