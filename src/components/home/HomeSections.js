import Hero from "./Hero";
import Categories from "./Categories";
import MapSection from "./MapSection";
import PopularTemples from "./PopularTemples";
import StatesGrid from "./StatesGrid";
import Festivals from "./Festivals";
import PilgrimageRoutes from "./PilgrimageRoutes";
import Guides from "./Guides";
import Gallery from "./Gallery";
import Trust from "./Trust";

// Maps the "type" of each section in home.json to its component.
// Reorder, remove or duplicate sections by editing home.json only.
const SECTION_COMPONENTS = {
  hero: Hero,
  categories: Categories,
  map: MapSection,
  popularTemples: PopularTemples,
  states: StatesGrid,
  festivals: Festivals,
  routes: PilgrimageRoutes,
  guides: Guides,
  gallery: Gallery,
  trust: Trust,
};

export default function HomeSections({ sections }) {
  return sections.map((section, i) => {
    const Section = SECTION_COMPONENTS[section.type];
    if (!Section) {
      if (process.env.NODE_ENV !== "production") console.warn(`Unknown home section type: ${section.type}`);
      return null;
    }
    return <Section key={`${section.type}-${i}`} section={section} />;
  });
}
