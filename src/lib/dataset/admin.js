// Server helpers for dashboard pages: auth check + fresh (uncached) data.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";
import { DATASET_TYPES, readDatasetFresh } from "./store";
import { computeStats, slugify } from "./transform";
import { LOCALE_CODES } from "@/i18n/config";

// proxy.js guards /dashboard already; pages check again on the server.
export async function requireUser() {
  const session = await verifySessionToken((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/dashboard/login");
  return session.user;
}

const key = (v) => slugify(v ?? "");

export async function getAdminData() {
  const lists = await Promise.all(DATASET_TYPES.map((t) => readDatasetFresh(t)));
  const data = Object.fromEntries(DATASET_TYPES.map((t, i) => [t, lists[i]]));
  const { temples } = data;

  // States: dataset rows + states seen on temples, with temple/city counts.
  const states = new Map();
  for (const s of data.states) states.set(key(s.name), { name: s.name, slug: s.slug, cities: new Set(s.cities ?? []), temples: 0 });
  // Cities: dataset rows + cities seen on temples.
  const cities = new Map();
  for (const c of data.cities) cities.set(key(c.name), { name: c.name, slug: c.slug, state: c.state, temples: 0 });

  for (const t of temples) {
    if (t.state) {
      if (!states.has(key(t.state))) states.set(key(t.state), { name: t.state, slug: key(t.state), cities: new Set(), temples: 0 });
      const st = states.get(key(t.state));
      st.temples++;
      if (t.city) st.cities.add(t.city);
    }
    if (t.city) {
      if (!cities.has(key(t.city))) cities.set(key(t.city), { name: t.city, slug: key(t.city), state: t.state, temples: 0 });
      cities.get(key(t.city)).temples++;
    }
  }

  const byCount = (a, b) => b.temples - a.temples || a.name.localeCompare(b.name);
  const stats = computeStats(data);
  return {
    data,
    states: [...states.values()].map((s) => ({ ...s, cities: s.cities.size })).sort(byCount),
    cities: [...cities.values()].sort(byCount),
    stats: {
      ...stats,
      // Rough page count: each temple in every language, plus listing pages.
      pages: (temples.length + stats.states + stats.festivals + stats.routes + 20) * LOCALE_CODES.length,
    },
  };
}
