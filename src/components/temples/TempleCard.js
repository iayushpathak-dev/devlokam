import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowRight, MapPin } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { getUi } from "@/lib/content";
import { format } from "@/lib/merge";

// badge: text shown on the image (defaults to the temple tag).
// showExplore: footer row with deity + "Explore" (home style) vs deity only.
export default async function TempleCard({ temple, badge, showExplore = true, compact = false }) {
  const labels = (await getUi()).templeCard;
  const label = badge === undefined ? temple.tag : badge;
  return (
    <Link
      href={ROUTES.temple(temple.id)}
      aria-label={format(labels.ariaLabel, temple)}
      className="group block h-full overflow-hidden rounded-2xl border border-border/60 bg-card shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={temple.image}
          alt={format(labels.imageAlt, temple)}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-smooth duration-700 group-hover:scale-105"
        />
        {label && (
          <div className="absolute start-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur">
            {label}
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="p-5">
        <h3
          className={`font-display font-semibold text-foreground transition-smooth group-hover:text-primary ${compact ? "text-xl" : "text-2xl"}`}
        >
          {temple.name}
        </h3>
        <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {temple.city}, {temple.state}
          </span>
        </div>
        {!compact && (
          <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
            <span className="text-sm text-foreground/70">{temple.deity}</span>
            {showExplore && (
              <span
                className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-smooth group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              >
                {labels.explore} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
