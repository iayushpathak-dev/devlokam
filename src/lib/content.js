// Single entry point for all content (server-only).
//
// Two kinds of content:
// 1. Page/UI copy: src/content/en/*.json (complete English) + optional
//    src/content/<locale>/*.json overrides, deep-merged. See docs/I18N.md.
// 2. Data (temples, cities, states, deities, festivals, routes): /data/*.json,
//    filled by CSV uploads in the dashboard. This is the source of truth for
//    everything data-driven on the site. Locale overrides for data live in
//    src/content/<locale>/<type>.json, keyed by id/slug. See docs/DASHBOARD.md.
import { lang } from "next/root-params";
import { DEFAULT_LOCALE, hasLocale } from "@/i18n/config";
import { readDataset } from "@/lib/dataset/store";
import { slugify } from "@/lib/dataset/transform";
import { deepMerge, format } from "./merge";

import siteEn from "@/content/en/site.json";
import uiEn from "@/content/en/ui.json";
import homeEn from "@/content/en/home.json";
import pilgrimagesEn from "@/content/en/pilgrimages.json";
import blogEn from "@/content/en/blog.json";
import aboutEn from "@/content/en/pages/about.json";
import missionEn from "@/content/en/pages/mission.json";
import contributorsEn from "@/content/en/pages/contributors.json";
import contactEn from "@/content/en/pages/contact.json";
import privacyEn from "@/content/en/pages/privacy.json";
import blogPageEn from "@/content/en/pages/blog.json";
import planYatraEn from "@/content/en/pages/plan-yatra.json";
import searchEn from "@/content/en/pages/search.json";
import templePageEn from "@/content/en/pages/temple.json";
import pilgrimagePageEn from "@/content/en/pages/pilgrimage.json";
import notFoundEn from "@/content/en/pages/not-found.json";

const BASE = {
  site: siteEn,
  ui: uiEn,
  home: homeEn,
  pilgrimages: pilgrimagesEn,
  blog: blogEn,
  "pages/about": aboutEn,
  "pages/mission": missionEn,
  "pages/contributors": contributorsEn,
  "pages/contact": contactEn,
  "pages/privacy": privacyEn,
  "pages/blog": blogPageEn,
  "pages/plan-yatra": planYatraEn,
  "pages/search": searchEn,
  "pages/temple": templePageEn,
  "pages/pilgrimage": pilgrimagePageEn,
  "pages/not-found": notFoundEn,
};

// Loads src/content/<locale>/<name>.json if it exists, else null.
async function loadOverride(locale, name) {
  try {
    if (name.startsWith("pages/")) {
      const page = name.slice(6);
      return (await import(`@/content/${locale}/pages/${page}.json`)).default;
    }
    return (await import(`@/content/${locale}/${name}.json`)).default;
  } catch {
    return null;
  }
}

const cache = new Map();

async function load(name, locale) {
  const key = `${locale}:${name}`;
  if (!cache.has(key)) {
    const base = BASE[name];
    const value =
      locale === DEFAULT_LOCALE ? Promise.resolve(base) : loadOverride(locale, name).then((o) => deepMerge(base, o));
    cache.set(key, value);
  }
  return cache.get(key);
}

// Current locale from the [lang] route segment.
export async function getLang() {
  const l = await lang();
  return hasLocale(l) ? l : DEFAULT_LOCALE;
}

const get = async (name) => load(name, await getLang());

export const getSite = () => get("site");
export const getUi = () => get("ui");
export const getHome = () => get("home");
export const getInfoPage = (key) => get(`pages/${key}`);
export const getBlogPage = () => get("pages/blog");
export const getPlanYatraPage = () => get("pages/plan-yatra");
export const getSearchPage = () => get("pages/search");
export const getTemplePage = () => get("pages/temple");
export const getPilgrimagePage = () => get("pages/pilgrimage");
export const getNotFoundPage = () => get("pages/not-found");

/* ------------------------------------------------------------------ */
/* CSV-backed data                                                     */
/* ------------------------------------------------------------------ */

// A dataset in the current locale (English data + translation overrides).
export async function getData(type) {
  const [base, locale] = await Promise.all([readDataset(type), getLang()]);
  if (locale === DEFAULT_LOCALE) return base;
  return deepMerge(base, await loadOverride(locale, type));
}

const lower = (v) => String(v ?? "").toLowerCase();

// Pairs each localized item with its English original (for matching).
async function withEnglish(type) {
  const [local, en] = await Promise.all([getData(type), readDataset(type)]);
  return local.map((item, i) => ({ item, en: en[i] ?? item }));
}

// Temples
export const getTemples = () => getData("temples");
export const getTemple = async (id) => (await getTemples()).find((t) => t.id === id);
export const getTemplesByIds = async (ids) => {
  const all = await getTemples();
  return ids.map((id) => all.find((t) => t.id === id)).filter(Boolean);
};
export const allTempleIds = async () => (await readDataset("temples")).map((t) => t.id);

// Home "Popular temples": explicit ids from home.json, else rows marked
// featured in the CSV, else the first `limit` temples.
export async function getPopularTemples(ids, limit = 6) {
  if (ids?.length) return getTemplesByIds(ids);
  const all = await getTemples();
  const featured = all.filter((t) => t.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export async function getRelatedTemples(temple, labels, limit = 3) {
  const vars = { tag: temple.tag, deity: temple.deity, state: temple.state };
  const pairs = await withEnglish("temples");
  const me = pairs.find((p) => p.item.id === temple.id)?.en ?? temple;
  return pairs
    .filter(({ item }) => item.id !== temple.id)
    .map(({ item, en }) => {
      if (en.tag && en.tag === me.tag) return { ...item, relation: format(labels.sameTag, vars) };
      if (en.deity && en.deity === me.deity) return { ...item, relation: format(labels.sameDeity, vars) };
      if (en.state && en.state === me.state) return { ...item, relation: format(labels.sameState, vars) };
      return null;
    })
    .filter(Boolean)
    .slice(0, limit);
}

// Count temples for a category card. match = { field, contains: "a|b" } or
// { field, equals: value }.
export async function countTemples({ field, contains, equals }) {
  const pairs = await withEnglish("temples");
  if (equals !== undefined) return pairs.filter(({ en }) => en[field] === equals).length;
  const needles = lower(contains).split("|").filter(Boolean);
  return pairs.filter(({ item, en }) =>
    needles.some((n) => lower(item[field]).includes(n) || lower(en[field]).includes(n)),
  ).length;
}

// "1,234" style number for stats (Indian digit grouping).
export const formatCount = (n) => Number(n).toLocaleString("en-IN");

// Resolve a stat entry from home.json: { stat: "temples" } or { value: "12" }.
export async function resolveStats(items) {
  const stats = await getStats();
  return items.map((it) => ({ ...it, value: it.stat ? formatCount(stats[it.stat] ?? 0) : it.value }));
}

// Search matches localized and English fields, so "Shiva" and "शिव" both work.
// festival / route filters use the festivals and routes datasets.
export async function searchTemples({ q = "", state = "", city = "", deity = "", festival = "", route = "" }) {
  const [qq, s, c, d, f, r] = [q, state, city, deity, festival, route].map((v) => lower(v).trim());
  const pairs = await withEnglish("temples");

  let festivalTemples = null;
  if (f) {
    const fest = (await readDataset("festivals")).find((x) => x.slug === f || lower(x.name) === f);
    festivalTemples = new Set((fest?.temples ?? []).map(lower));
  }
  let routeTemples = null;
  if (r) {
    const rt = (await readDataset("routes")).find((x) => x.slug === r || lower(x.name) === r);
    routeTemples = new Set((rt?.temples ?? []).map(lower));
  }

  return pairs
    .filter(({ item, en }) => {
      const field = (k) => `${lower(item[k])} ${lower(en[k])}`;
      const haystack = ["name", "city", "state", "deity", "tag"].map(field).join(" ");
      if (qq && !haystack.includes(qq)) return false;
      if (s && !field("state").includes(s)) return false;
      if (c && !field("city").includes(c)) return false;
      if (d && !field("deity").includes(d)) return false;
      if (festivalTemples) {
        const inList = festivalTemples.has(lower(en.name)) || festivalTemples.has(en.id);
        const fName = f.replace(/-/g, " ");
        const hasFest = (en.details?.festivals ?? []).some((x) => lower(x).replace(/-/g, " ").includes(fName));
        if (!inList && !hasFest) return false;
      }
      if (routeTemples && !routeTemples.has(lower(en.name)) && !routeTemples.has(en.id)) return false;
      return true;
    })
    .map(({ item }) => item);
}

// States: the states dataset plus every state that has temples, with counts.
export async function getStates() {
  const [statesLocal, statesEn, temples] = await Promise.all([getData("states"), readDataset("states"), withEnglish("temples")]);
  const map = new Map();
  statesEn.forEach((st, i) => {
    const slug = st.slug || slugify(st.name);
    map.set(slug, { slug, name: statesLocal[i]?.name ?? st.name, nameEn: st.name, count: 0 });
  });
  for (const { item, en } of temples) {
    if (!en.state) continue;
    const slug = slugify(en.state);
    if (!map.has(slug)) map.set(slug, { slug, name: item.state, nameEn: en.state, count: 0 });
    map.get(slug).count++;
  }
  return [...map.values()];
}

export const getFestivals = () => getData("festivals");
export const getRoutes = () => getData("routes");

// Numbers shown in hero/map stats ("stat": "temples" in home.json).
export async function getStats() {
  const [temples, cities, deities, festivals, routes, states] = await Promise.all([
    readDataset("temples"),
    readDataset("cities"),
    readDataset("deities"),
    readDataset("festivals"),
    readDataset("routes"),
    getStates(),
  ]);
  const unique = (list) => new Set(list.filter(Boolean).map(lower)).size;
  return {
    temples: temples.length,
    cities: unique([...cities.map((c) => c.name), ...temples.map((t) => t.city)]),
    states: states.length,
    deities: unique([...deities.map((d) => d.name), ...temples.map((t) => t.deity)]),
    festivals: festivals.length,
    routes: routes.length,
    mapped: temples.filter((t) => t.details?.coordinates?.lat != null).length,
  };
}

// Pilgrimage guides (Jyotirlinga, Char Dham, Shakti Peeth)
export const getPilgrimages = () => get("pilgrimages");
export const getPilgrimage = async (slug) => (await getPilgrimages()).find((p) => p.slug === slug);
export async function findPilgrimageByTerm(term) {
  const t = term.trim().toLowerCase();
  if (!t) return undefined;
  return (await getPilgrimages()).find((p) => p.matchTerms.includes(t));
}
export async function getFeaturedTemples(guide) {
  const tag = pilgrimagesEn.find((p) => p.slug === guide.slug)?.templeTag;
  if (!tag) return [];
  const pairs = await withEnglish("temples");
  return pairs.filter(({ en }) => lower(en.tag) === lower(tag)).map(({ item }) => item);
}

// Blog
export const getBlogPosts = () => get("blog");
export const getBlogPost = async (slug) => (await getBlogPosts()).find((p) => p.slug === slug);
export const allBlogSlugs = () => blogEn.map((p) => p.slug);
