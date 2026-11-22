import Image from "next/image";
import Link from "@/components/ui/Link";
import { Sparkles } from "lucide-react";
import SiteSearchBar from "@/components/search/SiteSearchBar";
import { resolveStats } from "@/lib/content";

export default async function Hero({ section }) {
  const stats = await resolveStats(section.stats);
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden">
      <Image
        src={section.image.src}
        alt={section.image.alt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-maroon/40 via-transparent to-transparent" />

      <div className="container relative z-10 animate-fade-up pb-16 pt-32 md:pb-24">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/15 px-4 py-1.5 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-wide text-gold-light">{section.eyebrow}</span>
          </div>
          <h1 className="mb-6 font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl md:text-7xl lg:text-8xl">
            {section.title}
            <br />
            <span className="text-gradient-gold">{section.titleHighlight}</span>
          </h1>
          <p className="mb-10 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">{section.subtitle}</p>

          <SiteSearchBar variant="hero" />

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="me-1 self-center text-xs text-white/70">{section.trendingLabel}</span>
            {section.trending.map((t) => (
              <Link
                key={t.label}
                href={t.href}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white backdrop-blur transition-smooth hover:border-gold/40 hover:bg-gold/20"
              >
                {t.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-16 grid max-w-3xl grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-white">
              <div className="text-gradient-gold font-display text-3xl font-semibold md:text-4xl">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
