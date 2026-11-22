import { Suspense } from "react";
import Link from "@/components/ui/Link";
import { redirect } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import TempleCard from "@/components/temples/TempleCard";
import SiteSearchBar from "@/components/search/SiteSearchBar";
import { findPilgrimageByTerm, getFestivals, getLang, getRoutes, getSearchPage, searchTemples } from "@/lib/content";
import { format } from "@/lib/merge";
import { cn, titleCase } from "@/lib/utils";

const FILTER_KEYS = ["q", "state", "city", "deity", "festival", "route"];

function readParams(sp) {
  const out = {};
  for (const key of [...FILTER_KEYS, "page"]) {
    const v = sp[key];
    out[key] = (Array.isArray(v) ? v[0] : v) ?? "";
  }
  return out;
}

// Display text for each filter: festival/route slugs become their names.
async function displayValues(params) {
  const values = Object.fromEntries(FILTER_KEYS.map((k) => [k, titleCase(params[k])]));
  if (params.festival) values.festival = (await getFestivals()).find((x) => x.slug === params.festival)?.name ?? values.festival;
  if (params.route) values.route = (await getRoutes()).find((x) => x.slug === params.route)?.name ?? values.route;
  return values;
}

// Heading + description built from the templates in search.json.
function describe(params, page, values) {
  const active = FILTER_KEYS.filter((k) => params[k]);
  if (!active.length) return { heading: page.heading, description: page.seo.description };
  const preset = page.queries[params.q.trim().toLowerCase()];
  if (preset && active.length === 1 && params.q) return { heading: titleCase(params.q), description: preset.description };
  const order = ["festival", "route", "q", "deity", "city", "state"].filter((k) => params[k]);
  const heading = order.map((k) => format(page.headingParts[k], { value: values[k] })).join(" — ");
  const parts = order.map((k) => format(page.descriptionParts[k], { value: values[k] })).join(" ");
  return { heading, description: format(page.descriptionTemplate, { parts }) };
}

export async function generateMetadata({ searchParams }) {
  const page = await getSearchPage();
  const params = readParams(await searchParams);
  const preset = page.queries[params.q.trim().toLowerCase()];
  if (preset) return { title: preset.title, description: preset.description };
  const { heading, description } = describe(params, page, await displayValues(params));
  return { title: heading === page.heading ? page.seo.title : format(page.metaTitle, { heading }), description };
}

export default async function SearchPage({ searchParams }) {
  const page = await getSearchPage();
  return (
    <main className="container flex-1 py-10 md:py-14">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-smooth hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /> {page.backLabel}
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
  if (!params.state && !params.city && !params.deity && !params.festival && !params.route && currentPage === 1) {
    const guide = await findPilgrimageByTerm(params.q);
    if (guide) redirect(`/${await getLang()}/${guide.slug}`);
  }

  const results = await searchTemples(params);
  const totalPages = Math.max(1, Math.ceil(results.length / page.pageSize));
  const pageNum = Math.min(currentPage, totalPages);
  const start = (pageNum - 1) * page.pageSize;
  const pageItems = results.slice(start, start + page.pageSize);
  const values = await displayValues(params);
  const { heading, description } = describe(params, page, values);
  const filters = FILTER_KEYS.filter((k) => params[k]).map((k) => [page.filterNames[k], values[k]]);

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
        {pageNum > 1 && (
          <span className="ms-2 text-2xl font-normal text-muted-foreground md:text-3xl">
            {format(page.pageSuffix, { page: pageNum })}
          </span>
        )}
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
        {results.length} {results.length === 1 ? page.resultOne : page.resultMany}
        {totalPages > 1 &&
          ` · ${format(page.showing, { from: start + 1, to: start + pageItems.length, page: pageNum, total: totalPages })}`}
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
            <nav aria-label={page.paginationLabel} className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <Button
                href={pageNum > 1 ? pageHref(pageNum - 1) : undefined}
                disabled={pageNum <= 1}
                variant="outline"
                size="sm"
              >
                <ChevronLeft className="rtl:rotate-180" /> {page.previous}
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
                {page.next} <ChevronRight className="rtl:rotate-180" />
              </Button>
            </nav>
          )}
        </>
      )}
    </>
  );
}
