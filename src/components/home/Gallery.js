import Image from "next/image";
import Link from "@/components/ui/Link";
import SectionHeader from "@/components/ui/SectionHeader";
import { getTemples, getTemplesByIds } from "@/lib/content";

// Auto-scrolling photo strip (pure CSS marquee, pauses on hover).
export default async function Gallery({ section }) {
  const temples = section.templeIds ? await getTemplesByIds(section.templeIds) : await getTemples();
  const loop = [...temples, ...temples];
  return (
    <section id={section.id} className="overflow-hidden bg-background py-20">
      <div className="container">
        <SectionHeader eyebrow={section.eyebrow} title={section.title} subtitle={section.subtitle} className="mb-10" />
      </div>
      <div className="overflow-hidden pb-4">
        <div className="flex w-max animate-marquee gap-4 px-6 hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <Link
              key={`${t.id}-${i}`}
              href={`/temple/${t.id}`}
              aria-hidden={i >= temples.length}
              tabIndex={i >= temples.length ? -1 : undefined}
              className="group relative aspect-[4/5] w-72 shrink-0 overflow-hidden rounded-2xl shadow-card md:w-96"
            >
              <Image
                src={t.image}
                alt={t.name}
                fill
                sizes="384px"
                className="object-cover transition-smooth duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-white">
                <div className="font-display text-xl font-semibold">{t.name}</div>
                <div className="mt-1 text-xs text-gold-light">
                  {t.city}, {t.state}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
