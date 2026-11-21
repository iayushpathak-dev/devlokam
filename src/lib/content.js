// Single entry point for all JSON content. Pages and components read
// content through these helpers instead of importing JSON files directly,
// so the data source can later move to a CMS or API in one place.
import site from "@/content/site.json";
import home from "@/content/home.json";
import temples from "@/content/temples.json";
import pilgrimages from "@/content/pilgrimages.json";
import blogPosts from "@/content/blog.json";
import about from "@/content/pages/about.json";
import mission from "@/content/pages/mission.json";
import contributors from "@/content/pages/contributors.json";
import contact from "@/content/pages/contact.json";
import privacy from "@/content/pages/privacy.json";
import blogPage from "@/content/pages/blog.json";
import planYatra from "@/content/pages/plan-yatra.json";
import searchPage from "@/content/pages/search.json";
import templePage from "@/content/pages/temple.json";
import pilgrimagePage from "@/content/pages/pilgrimage.json";
import notFound from "@/content/pages/not-found.json";

const infoPages = { about, mission, contributors, contact, privacy };

export const getSite = () => site;
export const getHome = () => home;
export const getInfoPage = (key) => infoPages[key];
export const getBlogPage = () => blogPage;
export const getPlanYatraPage = () => planYatra;
export const getSearchPage = () => searchPage;
export const getTemplePage = () => templePage;
export const getPilgrimagePage = () => pilgrimagePage;
export const getNotFoundPage = () => notFound;

// Temples
export const getTemples = () => temples;
export const getTemple = (id) => temples.find((t) => t.id === id);
export const getTemplesByIds = (ids) => ids.map(getTemple).filter(Boolean);

export function getRelatedTemples(temple, labels, limit = 3) {
  const fill = (s) => s.replace("{tag}", temple.tag).replace("{deity}", temple.deity).replace("{state}", temple.state);
  return temples
    .filter((t) => t.id !== temple.id)
    .map((t) => {
      if (t.tag === temple.tag) return { ...t, relation: fill(labels.sameTag) };
      if (t.deity === temple.deity) return { ...t, relation: fill(labels.sameDeity) };
      if (t.state === temple.state) return { ...t, relation: fill(labels.sameState) };
      return null;
    })
    .filter(Boolean)
    .slice(0, limit);
}

export function searchTemples({ q = "", state = "", city = "", deity = "" }) {
  const [qq, s, c, d] = [q, state, city, deity].map((v) => v.trim().toLowerCase());
  return temples.filter((t) => {
    const haystack = [t.name, t.city, t.state, t.deity, t.tag].join(" ").toLowerCase();
    if (qq && !haystack.includes(qq)) return false;
    if (s && !t.state.toLowerCase().includes(s)) return false;
    if (c && !t.city.toLowerCase().includes(c)) return false;
    if (d && !t.deity.toLowerCase().includes(d)) return false;
    return true;
  });
}

// Pilgrimage guides (Jyotirlinga, Char Dham, Shakti Peeth)
export const getPilgrimages = () => pilgrimages;
export const getPilgrimage = (slug) => pilgrimages.find((p) => p.slug === slug);
export const findPilgrimageByTerm = (term) => {
  const t = term.trim().toLowerCase();
  return t ? pilgrimages.find((p) => p.matchTerms.includes(t)) : undefined;
};
export const getFeaturedTemples = (guide) =>
  guide.templeTag ? temples.filter((t) => t.tag.toLowerCase() === guide.templeTag.toLowerCase()) : [];

// Blog
export const getBlogPosts = () => blogPosts;
export const getBlogPost = (slug) => blogPosts.find((p) => p.slug === slug);
