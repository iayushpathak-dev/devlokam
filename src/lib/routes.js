// Central route map — use these instead of hard-coded strings in code.
// (Links that editors manage live in the JSON content files.)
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
  blogPost: (slug) => `/blog/${slug}`,
};
