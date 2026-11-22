import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowRight, Clock } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Guides({ section }) {
  return (
    <section id={section.id} className="bg-muted/40 py-20">
      <div className="container">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader eyebrow={section.eyebrow} title={section.title} align="left" className="mb-0" />
          <Link
            href={section.viewAll.href}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-smooth hover:gap-2"
          >
            {section.viewAll.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {section.items.map((g) => (
            <Link
              key={g.title}
              href={g.href}
              className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-smooth hover:shadow-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={g.image}
                  alt={g.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-smooth duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 font-semibold text-primary">{g.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" /> {g.read}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold leading-snug text-foreground transition-smooth group-hover:text-primary">
                  {g.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
