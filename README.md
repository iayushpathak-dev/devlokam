# Devlokam

India's temple discovery portal, built with Next.js 16 (App Router) and Tailwind CSS v4. Available in English and the 22 scheduled languages of India.

```bash
npm install
npm run dev     # http://localhost:3000 (redirects to /en, /hi, … by browser language)
npm run build   # production build
```

Docs: [docs/WORKLOG.md](docs/WORKLOG.md) (what's done and open items) · [docs/DASHBOARD.md](docs/DASHBOARD.md) (CSV data dashboard) · [docs/I18N.md](docs/I18N.md) (languages and translation rules).

## Data comes from CSV

Temples, cities, states, deities, festivals and pilgrimage routes live in `data/*.json`, the source of truth. They are filled by uploading CSV files at **`/dashboard`** (login required; copy `.env.example` to `.env.local` and set users). Uploads are merged by slug and the site updates immediately. Commit `data/*.json` after uploading. See [docs/DASHBOARD.md](docs/DASHBOARD.md).

## Page text is JSON-driven

All page text, links, images and page structure live in `src/content/`. English in `src/content/en/` is complete; other languages (`src/content/<locale>/`) only hold translated strings and fall back to English. Most changes need no code.

| What you want to change | File (under `src/content/en/`) |
|---|---|
| Brand, nav links, footer, popular searches | `site.json` |
| Shared UI words (aria-labels, "Explore", language dropdown) | `ui.json` |
| Home page sections (order, text, cards) | `home.json` |
| Temple/state/festival/route **data** | `data/*.json` via the dashboard (not `src/content`) |
| Jyotirlinga / Char Dham / Shakti Peeth guides | `pilgrimages.json` |
| Blog posts | `blog.json` |
| About, Mission, Contributors, Contact, Privacy | `pages/<name>.json` |
| Temple page section order and labels | `pages/temple.json` |
| Search, blog, planner, guide and 404 labels | `pages/*.json` |
| Languages offered | `src/content/locales.json` |

Images go in `public/images/` and are referenced as `/images/...` in JSON. Links in JSON are written without a language (`/search`); the language prefix is added automatically.

### Common tasks

- **Add or update temples:** upload a temples CSV at `/dashboard/import-export`. Its page appears at `/<lang>/temple/<slug>`. Set `featured` to `yes` to show it on the home page.
- **Translate something:** put the same key path in `src/content/<locale>/<file>.json`. See [docs/I18N.md](docs/I18N.md) for merge rules.
- **Reorder or hide a home section:** move or delete its object in the `sections` array of `en/home.json` (and keep translations in the same order). Section `type`s: `hero`, `categories`, `map`, `popularTemples`, `states`, `festivals`, `routes`, `guides`, `gallery`, `trust`.
- **Info page content:** each page has a `blocks` array. Block `type`s: `text`, `list`, `cards`, `groups`, `contactInfo`, `contactForm`, `note`. A paragraph can be a string or a list of segments, e.g. `[{ "text": "See our " }, { "text": "contact page", "href": "/contact" }]`.
- **Icons in JSON** use lucide icon names (e.g. `"MapPin"`). A new name must first be added to `src/components/ui/Icon.js`.

## Code layout

- `src/lib/content.js`: the only place that reads JSON; returns content for the current language.
- `src/i18n/`: language helpers; `src/proxy.js`: redirects URLs without a language.
- `src/components/`: `layout/` (navbar, footer, language dropdown), `home/` (one file per home section), `temple/`, `pilgrimage/`, `pages/` (info page shell and block renderer), `search/`, `blog/`, `planner/`, `ui/`.
- `src/app/[lang]/`: thin route files that load content and render components.

## Not connected yet

These forms show the UI but have no backend: the AI yatra planner, the newsletter signup, and the contact form (it opens the visitor's email app).
