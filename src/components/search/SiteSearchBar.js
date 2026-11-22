import SearchBar from "./SearchBar";
import { getPilgrimages, getSearchPage, getStates, getTemples } from "@/lib/content";

// Server wrapper: passes only the (localized) fields the client search bar needs.
export default async function SiteSearchBar({ variant = "hero" }) {
  const [temples, guides, states, searchPage] = await Promise.all([
    getTemples(),
    getPilgrimages(),
    getStates(),
    getSearchPage(),
  ]);
  const data = {
    temples: temples.map(({ id, name, city, state, deity, tag }) => ({ id, name, city, state, deity, tag })),
    guides: guides.map(({ slug, matchTerms, hero }) => ({ slug, matchTerms, title: hero.title, eyebrow: hero.eyebrow })),
    states: states.map((s) => s.name),
  };
  return <SearchBar variant={variant} data={data} labels={searchPage.searchBar} />;
}
