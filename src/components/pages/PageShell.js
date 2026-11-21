// Maroon header + content column used by About, Mission, Contact, Blog, etc.
export default function PageShell({ eyebrow, heading, intro, children }) {
  return (
    <main className="flex-1">
      <section className="bg-maroon text-maroon-foreground">
        <div className="container max-w-4xl py-20">
          {eyebrow && (
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-light">{eyebrow}</p>
          )}
          <h1 className="mb-6 font-display text-4xl font-semibold md:text-5xl lg:text-6xl">{heading}</h1>
          {intro && <p className="max-w-3xl text-lg leading-relaxed text-maroon-foreground/80 md:text-xl">{intro}</p>}
        </div>
      </section>
      <section className="container max-w-4xl py-16">
        <article className="space-y-8 leading-relaxed text-foreground/85">{children}</article>
      </section>
    </main>
  );
}
