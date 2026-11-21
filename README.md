# Devlokam

India's temple discovery portal, built with Next.js 16 (App Router) and Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Content is JSON-driven

All text, links, images and page structure live in `src/content/`. Most changes need no code.

| What you want to change | File |
|---|---|
| Brand, nav links, footer, popular searches, states list | `src/content/site.json` |
| Home page sections (order, text, cards) | `src/content/home.json` |
| Temples (all detail fields) | `src/content/temples.json` |
| Jyotirlinga / Char Dham / Shakti Peeth guides | `src/content/pilgrimages.json` |
| Blog posts | `src/content/blog.json` |
| About, Mission, Contributors, Contact, Privacy | `src/content/pages/<name>.json` |
| Temple page section order and labels | `src/content/pages/temple.json` |
| Search, blog, planner, guide and 404 labels | `src/content/pages/*.json` |

Images go in `public/images/` and are referenced as `/images/...` in JSON.

### Common tasks

- **Add a temple:** add an object to `temples.json` with a unique `id`. Its page appears at `/temple/<id>`. Add the `id` to `templeIds` in the `popularTemples` section of `home.json` to show it on the home page.
- **Reorder or hide a home section:** move or delete its object in the `sections` array of `home.json`. Section `type`s: `hero`, `categories`, `map`, `popularTemples`, `states`, `festivals`, `routes`, `guides`, `gallery`, `trust`.
- **Info page content:** each page has a `blocks` array. Block `type`s: `text`, `list`, `cards`, `groups`, `contactInfo`, `contactForm`, `note`. A paragraph can be a string or a list of segments, e.g. `[{ "text": "See our " }, { "text": "contact page", "href": "/contact" }]`.
- **Icons in JSON** use lucide icon names (e.g. `"MapPin"`). A new name must first be added to `src/components/ui/Icon.js`.

## Code layout

- `src/lib/content.js`: the only place that imports JSON; pages read content through its helpers.
- `src/components/`: `layout/` (navbar, footer), `home/` (one file per home section), `temple/`, `pilgrimage/`, `pages/` (info page shell and block renderer), `search/`, `blog/`, `planner/`, `ui/`.
- `src/app/`: thin route files that load content and render components.

## Not connected yet

These forms show the UI but have no backend: the AI yatra planner, the newsletter signup, and the contact form (it opens the visitor's email app).
