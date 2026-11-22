import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import { resolveStats } from "@/lib/content";

export default async function MapSection({ section }) {
  const stats = await resolveStats(section.stats);
  return (
    <section id={section.id} className="gradient-deep relative overflow-hidden py-20">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, hsl(var(--gold)) 0%, transparent 40%), radial-gradient(circle at 80% 80%, hsl(var(--primary)) 0%, transparent 40%)",
        }}
      />
      <div className="container relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="text-primary-foreground">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">{section.eyebrow}</p>
            <h2 className="mb-5 font-display text-4xl font-semibold leading-tight md:text-5xl">
              {section.title}
              <br />
              {section.titleLine2}
            </h2>
            <p className="mb-8 max-w-md text-lg leading-relaxed text-primary-foreground/80">{section.subtitle}</p>
            <div className="mb-8 grid max-w-md grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="border-l-2 border-gold pl-3">
                  <div className="font-display text-2xl font-semibold text-gold-light">{s.value}</div>
                  <div className="text-xs uppercase tracking-wider text-primary-foreground/70">{s.label}</div>
                </div>
              ))}
            </div>
            <Button href={section.cta.href} variant="gold" size="lg">
              {section.cta.label} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
            </Button>
          </div>

          <div className="relative animate-float">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-gold/30 to-primary/30 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-gold/30 shadow-glow">
              <Image
                src={section.image.src}
                alt={section.image.alt}
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-lg bg-card/95 px-3 py-2 shadow-card backdrop-blur">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-xs font-medium text-foreground">{section.badgeTop}</span>
              </div>
              <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-card/95 px-3 py-2 shadow-card backdrop-blur">
                <span className="h-2 w-2 animate-flicker rounded-full bg-primary" />
                <span className="text-xs font-medium text-foreground">{section.badgeBottom}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
