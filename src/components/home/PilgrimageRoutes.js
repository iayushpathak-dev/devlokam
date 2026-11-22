import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Icon from "@/components/ui/Icon";
import { getHome, getPilgrimages, getRoutes, getTemples } from "@/lib/content";

// Routes come from data/routes.json (CSV: name, description, duration,
// stops, temples, image, icon). A route whose slug matches a pilgrimage guide
// (e.g. "char-dham") links to that guide; others open search for its temples.
export default async function PilgrimageRoutes({ section }) {
  const [routes, guides, temples, home] = await Promise.all([getRoutes(), getPilgrimages(), getTemples(), getHome()]);
  const items = routes.slice(0, section.limit ?? routes.length);
  if (!items.length) return null;
  const fallbackImage = home.sections.find((s) => s.type === "hero")?.image?.src;

  const hrefFor = (r) => {
    const guide = guides.find((g) => r.slug === g.slug || r.slug.startsWith(`${g.slug}-`));
    return guide ? `/${guide.slug}` : `/search?route=${encodeURIComponent(r.slug)}`;
  };
  const imageFor = (r) => {
    if (r.image) return r.image;
    const first = temples.find((t) => r.temples?.some((n) => n.toLowerCase() === t.name.toLowerCase()));
    return first?.image ?? fallbackImage;
  };

  return (
    <section id={section.id} className="bg-background py-20">
      <div className="container">
        <SectionHeader eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} />
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((r) => {
            const stops = r.stops?.length ? r.stops : (r.temples ?? []);
            return (
              <div
                key={r.slug}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-smooth hover:shadow-card"
              >
                <div className="grid sm:grid-cols-5">
                  <div className="relative aspect-square overflow-hidden sm:col-span-2 sm:aspect-auto">
                    <Image
                      src={imageFor(r)}
                      alt={r.name}
                      fill
                      sizes="(min-width: 768px) 20vw, 100vw"
                      className="object-cover transition-smooth duration-700 group-hover:scale-105"
                    />
                    <div className="gradient-saffron absolute start-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow-glow">
                      <Icon name={r.icon || section.defaultIcon} className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="p-6 sm:col-span-3">
                    {r.duration && (
                      <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">{r.duration}</div>
                    )}
                    <h3 className="mb-2 font-display text-2xl font-semibold text-foreground">{r.name}</h3>
                    {r.description && <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{r.description}</p>}
                    {stops.length > 0 && (
                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {stops.map((s) => (
                          <span key={s} className="rounded-full bg-muted px-2 py-1 text-[11px] text-foreground/80">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                    <Link
                      href={hrefFor(r)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-smooth hover:gap-2"
                    >
                      {section.linkLabel} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
