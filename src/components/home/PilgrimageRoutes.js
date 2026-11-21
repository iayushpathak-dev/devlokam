import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Icon from "@/components/ui/Icon";

export default function PilgrimageRoutes({ section }) {
  return (
    <section id={section.id} className="bg-background py-20">
      <div className="container">
        <SectionHeader eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} />
        <div className="grid gap-6 md:grid-cols-2">
          {section.items.map((r) => (
            <div
              key={r.name}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-smooth hover:shadow-card"
            >
              <div className="grid sm:grid-cols-5">
                <div className="relative aspect-square overflow-hidden sm:col-span-2 sm:aspect-auto">
                  <Image
                    src={r.image}
                    alt={r.name}
                    fill
                    sizes="(min-width: 768px) 20vw, 100vw"
                    className="object-cover transition-smooth duration-700 group-hover:scale-105"
                  />
                  <div className="gradient-saffron absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full shadow-glow">
                    <Icon name={r.icon} className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>
                <div className="p-6 sm:col-span-3">
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-primary">{r.duration}</div>
                  <h3 className="mb-2 font-display text-2xl font-semibold text-foreground">{r.name}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {r.stops.map((s) => (
                      <span key={s} className="rounded-full bg-muted px-2 py-1 text-[11px] text-foreground/80">
                        {s}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={r.href}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-smooth hover:gap-2"
                  >
                    {section.linkLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
