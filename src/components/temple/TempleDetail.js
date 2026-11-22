import Image from "next/image";
import Link from "@/components/ui/Link";
import { ArrowLeft, Calendar, ChevronRight, Clock, MapPin, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import TempleCard from "@/components/temples/TempleCard";
import { QuickInfoList, TempleMainSections } from "./TempleSections";
import { getRelatedTemples, getTemplePage } from "@/lib/content";
import { format } from "@/lib/merge";

function Card({ title, icon, children }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft">
      <h2 className="mb-4 inline-flex items-center gap-2 font-display text-xl font-semibold">
        {icon}
        {title}
      </h2>
      {children}
    </div>
  );
}

export default async function TempleDetail({ temple }) {
  const page = await getTemplePage();
  const d = temple.details ?? {};
  const related = await getRelatedTemples(temple, page.related);
  const fill = (s) => format(s, temple);

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="relative">
        <div className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
          <Image src={temple.image} alt={temple.name} fill preload sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="container relative flex h-full flex-col justify-end pb-12">
            <Button href="/" variant="ghost" size="sm" className="mb-6 self-start bg-card/40 backdrop-blur">
              <ArrowLeft className="me-1 h-4 w-4 rtl:rotate-180" /> {page.backLabel}
            </Button>
            <nav aria-label={page.breadcrumb.label} className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-primary">
                {page.breadcrumb.home}
              </Link>
              <ChevronRight className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
              <Link href="/search" className="hover:text-primary">
                {page.breadcrumb.temples}
              </Link>
              <ChevronRight className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
              <span className="text-foreground">{temple.name}</span>
            </nav>
            <span className="mb-3 self-start rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
              {temple.tag}
            </span>
            <h1 className="max-w-3xl font-display text-4xl font-semibold text-foreground md:text-6xl">{temple.name}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" /> {temple.deity}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" /> {temple.city}, {temple.state}
              </span>
              {d.established && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary" aria-hidden="true" /> {d.established}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="container grid gap-10 py-12 lg:grid-cols-3">
        <div className="space-y-10 lg:col-span-2">
          <TempleMainSections sections={page.mainSections} details={d} />
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Card title={page.quickInfo.title}>
            <QuickInfoList config={page.quickInfo} details={d} fallbackAddress={`${temple.city}, ${temple.state}`} />
            {d.coordinates && (
              <Button
                href={`https://www.google.com/maps/dir/?api=1&destination=${d.coordinates.lat},${d.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={format(page.directionsAria, temple)}
                className="mt-6 w-full"
              >
                <MapPin className="mr-2 h-4 w-4" /> {page.quickInfo.directionsLabel}
              </Button>
            )}
          </Card>

          <Card title={page.aarti.title} icon={<Clock className="h-5 w-5 text-primary" aria-hidden="true" />}>
            {d.timings?.aarti?.length ? (
              <>
                <ul className="list-none space-y-2 text-sm">
                  {d.timings.aarti.map((a) => (
                    <li key={a} className="flex gap-2">
                      <span className="text-primary">•</span>
                      {a}
                    </li>
                  ))}
                </ul>
                {d.timings.specialNote && (
                  <p className="mt-4 text-xs italic text-muted-foreground">{d.timings.specialNote}</p>
                )}
              </>
            ) : (
              <p className="text-xs italic text-muted-foreground">{page.aarti.empty}</p>
            )}
          </Card>

          <Card title={page.facilities.title}>
            {d.facilities?.length ? (
              <div className="flex flex-wrap gap-2">
                {d.facilities.map((f) => (
                  <span key={f} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                    {f}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm italic text-muted-foreground">{page.facilities.empty}</p>
            )}
          </Card>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="container pb-20" aria-labelledby="related-temples-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="related-temples-heading" className="font-display text-3xl font-semibold">
                {page.related.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{fill(page.related.subtitle)}</p>
            </div>
            <Link href="/search" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
              {page.related.browseAll} <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <li key={t.id}>
                <TempleCard temple={t} badge={t.relation} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
