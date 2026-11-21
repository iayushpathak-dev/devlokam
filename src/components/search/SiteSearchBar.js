import SearchBar from "./SearchBar";
import { getPilgrimages, getSearchPage, getSite, getTemples } from "@/lib/content";

// Server wrapper: passes only the fields the client search bar needs.
export default function SiteSearchBar({ variant = "hero" }) {
  const data = {
    temples: getTemples().map(({ id, name, city, state, deity, tag }) => ({ id, name, city, state, deity, tag })),
    guides: getPilgrimages().map(({ slug, matchTerms, hero }) => ({
      slug,
      matchTerms,
      title: hero.title,
      eyebrow: hero.eyebrow,
    })),
    states: getSite().states,
  };
  return <SearchBar variant={variant} data={data} labels={getSearchPage().searchBar} />;
}
