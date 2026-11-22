import Link from "@/components/ui/Link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TempleCard from "@/components/temples/TempleCard";
import { getPopularTemples } from "@/lib/content";

// Temples come from data/temples.json: rows with featured=yes in the CSV
// (or "templeIds" in home.json to pin a specific list).
export default async function PopularTemples({ section }) {
  const temples = await getPopularTemples(section.templeIds, section.limit);
  if (!temples.length) return null;
  return (
    <section id={section.id} aria-labelledby="popular-temples-heading" className="bg-muted/40 py-20">
      <div className="container">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={section.eyebrow}
            title={section.title}
            align="left"
            className="mb-0"
            titleId="popular-temples-heading"
          />
          <Link
            href={section.viewAll.href}
            className="inline-flex items-center gap-1 self-start text-sm font-medium text-primary underline-offset-4 hover:underline md:self-end"
          >
            {section.viewAll.label} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {temples.map((t) => (
            <li key={t.id}>
              <TempleCard temple={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
