import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import TempleCard from "@/components/temples/TempleCard";
import SiteSearchBar from "@/components/search/SiteSearchBar";
import { findPilgrimageByTerm, getSearchPage, searchTemples } from "@/lib/content";
import { cn, titleCase } from "@/lib/utils";

const FILTER_KEYS = ["q", "state", "city", "deity"];

function readParams(sp) {
  const out = {};
  for (const key of [...FILTER_KEYS, "page"]) {
    const v = sp[key];
    out[key] = (Array.isArray(v) ? v[0] : v) ?? "";
  }
  return out;
}

function describe(params, page) {
  const { q, state, city, deity } = params;
  if (!(q || state || city || deity)) return { heading: page.heading, description: page.seo.description };
  const preset = page.queries[q.trim().toLowerCase()];
  if (preset && !state && !city && !deity) return { heading: titleCase(q), description: preset.description };
  const parts = [];
  if (q) parts.push(`"${titleCase(q)}"`);
  if (deity) parts.push(`${titleCase(deity)} temples`);
  if (city) parts.push(`temples in ${titleCase(city)}`);
  if (state) parts.push(`temples in ${titleCase(state)}`);
  return {
    heading: parts.join(" — "),
    description: `Search Hindu temples ${[q && `matching "${titleCase(q)}"`, deity && `dedicated to ${titleCase(deity)}`, city && `in ${titleCase(city)}`, state && `across ${titleCase(state)}`].filter(Boolean).join(" ")} on Devlokam, India's temple discovery portal.`,
  };
}

export async function generateMetadata({ searchParams }) {
  const page = getSearchPage();
  const params = readParams(await searchParams);
  const preset = page.queries[params.q.trim().toLowerCase()];
  if (preset) return { title: preset.title, description: preset.description };
  const { heading, description } = describe(params, page);
  return { title: heading === page.heading ? page.seo.title : `${heading} | Devlokam`, description };
}

export default function SearchPage({ searchParams }) {
  const page = getSearchPage();
  return (
    <main className="container flex-1 py-10 md:py-14">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-smooth hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {page.backLabel}
      </Link>
      <Suspense fallback={<h1 className="mb-3 font-display text-4xl font-semibold md:text-5xl">{page.heading}</h1>}>
        <SearchResults searchParams={searchParams} page={page} />
      </Suspense>
    </main>
  );
}

async function SearchResults({ searchParams, page }) {
  const params = readParams(await searchParams);
  const currentPage = Math.max(1, parseInt(params.page || "1", 10) || 1);

  // "/search?q=char dham" → the dedicated guide page.
  const guide = !params.state && !params.city && !params.deity && currentPage === 1 && findPilgrimageByTerm(params.q);
  if (guide) redirect(`/${guide.slug}`);

  const results = searchTemples(params);
  const totalPages = Math.max(1, Math.ceil(results.length / page.pageSize));
  const pageNum = Math.min(currentPage, totalPages);
  const start = (pageNum - 1) * page.pageSize;
  const pageItems = results.slice(start, start + page.pageSize);
  const { heading, description } = describe(params, page);

  const filters = [
    params.q && ["Query", params.q],
    params.state && ["State", params.state],
    params.city && ["City", params.city],
    params.deity && ["Deity", params.deity],
  ].filter(Boolean);

  const pageHref = (n) => {
    const qs = new URLSearchParams();
    for (const k of FILTER_KEYS) if (params[k]) qs.set(k, params[k]);
    if (n > 1) qs.set("page", String(n));
    const s = qs.toString();
    return s ? `/search?${s}` : "/search";
  };

  return (
    <>
      <h1 className="mb-3 font-display text-4xl font-semibold text-foreground md:text-5xl">
        {heading}
        {pageNum > 1 && <span className="ml-2 text-2xl font-normal text-muted-foreground md:text-3xl">— Page {pageNum}</span>}
      </h1>
      <p className="mb-6 text-muted-foreground">{description}</p>
      <div className="mb-8">
        <SiteSearchBar variant="compact" />
      </div>

      {filters.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">{page.filtersLabel}</span>
          {filters.map(([k, v]) => (
            <span key={k} className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary">
              {k}: <span className="font-medium">{v}</span>
            </span>
          ))}
        </div>
      )}

      <div className="mb-4 text-sm text-muted-foreground">
        {results.length} {results.length === 1 ? "result" : "results"}
        {totalPages > 1 && ` · Showing ${start + 1}–${start + pageItems.length} (Page ${pageNum} of ${totalPages})`}
      </div>

      {pageItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <Search className="mx-auto mb-3 h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <h2 className="mb-2 font-display text-2xl">{page.empty.title}</h2>
          <p className="mb-4 text-muted-foreground">{page.empty.text}</p>
          <Button href={page.empty.cta.href} variant="saffron">
            {page.empty.cta.label}
          </Button>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((t) => (
              <TempleCard key={t.id} temple={t} showExplore={false} />
            ))}
          </div>
          {totalPages > 1 && (
            <nav aria-label="Search results pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <Button
                href={pageNum > 1 ? pageHref(pageNum - 1) : undefined}
                disabled={pageNum <= 1}
                variant="outline"
                size="sm"
              >
                <ChevronLeft /> Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Button
                  key={n}
                  href={pageHref(n)}
                  variant={n === pageNum ? "saffron" : "outline"}
                  size="sm"
                  aria-current={n === pageNum ? "page" : undefined}
                  className={cn(n === pageNum && "pointer-events-none")}
                >
                  {n}
                </Button>
              ))}
              <Button
                href={pageNum < totalPages ? pageHref(pageNum + 1) : undefined}
                disabled={pageNum >= totalPages}
                variant="outline"
                size="sm"
              >
                Next <ChevronRight />
              </Button>
            </nav>
          )}
        </>
      )}
    </>
  );
}
