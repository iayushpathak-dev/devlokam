// Central route map — use these instead of hard-coded strings in nav, footer and links.
export const ROUTES = {
  home: "/",
  planYatra: "/plan-yatra",
  jyotirlinga: "/jyotirlinga",
  charDham: "/char-dham",
  shaktiPeeth: "/shakti-peeth",
  search: (q) => (q ? `/search?q=${encodeURIComponent(q)}` : "/search"),
  temple: (slug) => `/temple/${slug}`,
  about: "/about",
  mission: "/mission",
  contributors: "/contributors",
  contact: "/contact",
  privacy: "/privacy",
  blog: "/blog",
};

// Section anchors on the home page used by the top nav.
export const HOME_SECTIONS = {
  popular: "popular",
  states: "states",
  routes: "routes",
  festivals: "festivals",
  guides: "guides",
  map: "map",
};

// Temple detail slugs (content will move to a data layer later).
export const TEMPLE_SLUGS = [
  "kashi-vishwanath",
  "tirupati-balaji",
  "kedarnath",
  "meenakshi",
  "jagannath-puri",
  "somnath",
  "vaishno-devi",
];
