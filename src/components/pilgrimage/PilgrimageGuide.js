import Link from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Sparkles } from "lucide-react";
import TempleCard from "@/components/temples/TempleCard";
import Faq from "@/components/ui/Faq";
import SiteSearchBar from "@/components/search/SiteSearchBar";
import { getFeaturedTemples, getPilgrimage, getPilgrimagePage } from "@/lib/content";
import { pageAlternates } from "@/i18n/metadata";

export async function pilgrimageMetadata(slug) {
  const guide = await getPilgrimage(slug);
  if (!guide) return {};
  return {
    title: guide.seo.title,
    description: guide.seo.description,
    keywords: guide.seo.keywords,
    alternates: await pageAlternates(`/${slug}`),
  };
}

// Shared page for /jyotirlinga, /char-dham, /shakti-peeth (data: pilgrimages.json).
export default async function PilgrimageGuide({ slug }) {
  const guide = await getPilgrimage(slug);
  if (!guide) notFound();
  const labels = await getPilgrimagePage();
  const featured = await getFeaturedTemples(guide);

  return (
    <main className="flex-1">
      <section className="gradient-saffron relative overflow-hidden">
        <div className="container py-16 text-center md:py-24">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-primary-foreground/80 transition-smooth hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /> {labels.backLabel}
          </Link>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/90">
            {guide.hero.eyebrow}
          </p>
          <h1 className="mb-5 font-display text-4xl font-semibold text-primary-foreground md:text-6xl">
            {guide.hero.title}
          </h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-primary-foreground/90 md:text-xl">
            {guide.hero.subtitle}
          </p>
        </div>
      </section>

      <div className="container py-12 md:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 text-lg leading-relaxed text-foreground/80">{guide.intro}</p>
        </div>

        <section className="mb-16">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-foreground md:text-4xl">
            {labels.sitesTitle}
          </h2>
          <ol className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {guide.highlights.map((site, i) => (
              <li
                key={site.name}
                className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-smooth hover:shadow-card"
              >
                <div className="flex items-start gap-3">
                  <div className="gradient-saffron flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-primary-foreground">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">{site.name}</h3>
                    <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{site.location}</span>
                    </div>
                    {site.note && <p className="mt-2 text-sm text-foreground/70">{site.note}</p>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto mb-16 max-w-3xl space-y-10">
          {guide.sections.map((s) => (
            <article key={s.heading}>
              <h2 className="mb-3 flex items-center gap-2 font-display text-2xl font-semibold text-foreground md:text-3xl">
                <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
                {s.heading}
              </h2>
              <p className="leading-relaxed text-foreground/80">{s.body}</p>
            </article>
          ))}
        </section>

        {featured.length > 0 && (
          <section className="mb-16">
            <h2 className="mb-8 text-center font-display text-3xl font-semibold text-foreground md:text-4xl">
              {labels.featuredTitle}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((t) => (
                <TempleCard key={t.id} temple={t} badge={null} compact />
              ))}
            </div>
          </section>
        )}

        {guide.faqs.length > 0 && (
          <section className="mx-auto mb-16 max-w-3xl">
            <h2 className="mb-8 text-center font-display text-3xl font-semibold text-foreground md:text-4xl">
              {labels.faqTitle}
            </h2>
            <Faq items={guide.faqs} />
          </section>
        )}

        <section className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 font-display text-2xl font-semibold text-foreground md:text-3xl">{labels.exploreTitle}</h2>
          <SiteSearchBar variant="compact" />
          <Link href={labels.browseAll.href} className="mt-4 inline-block text-sm text-primary underline-offset-4 hover:underline">
            {labels.browseAll.label}
          </Link>
        </section>
      </div>
    </main>
  );
}
