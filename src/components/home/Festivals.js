import Image from "next/image";
import Link from "@/components/ui/Link";
import { Calendar } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getFestivals, getHome } from "@/lib/content";

// Festivals come from data/festivals.json (CSV: name, month, description,
// image, temples). Each card opens search filtered to that festival.
export default async function Festivals({ section }) {
  const [festivals, home] = await Promise.all([getFestivals(), getHome()]);
  const items = festivals.slice(0, section.limit ?? festivals.length);
  if (!items.length) return null;
  const fallbackImage = home.sections.find((s) => s.type === "hero")?.image?.src;

  return (
    <section id={section.id} className="bg-gradient-to-b from-muted/30 to-background py-20">
      <div className="container">
        <SectionHeader eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((f) => (
            <Link
              key={f.slug}
              href={`/search?festival=${encodeURIComponent(f.slug)}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-card transition-smooth hover:shadow-glow"
            >
              <Image
                src={f.image || fallbackImage}
                alt={f.name}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-smooth duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                {f.month && (
                  <div className="mb-2 inline-flex items-center gap-1.5 text-xs text-gold-light">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-semibold uppercase tracking-wider">{f.month}</span>
                  </div>
                )}
                <h3 className="mb-2 font-display text-3xl font-semibold">{f.name}</h3>
                {f.description && <p className="text-sm leading-relaxed text-white/85">{f.description}</p>}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
