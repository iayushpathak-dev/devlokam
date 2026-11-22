# Work log

A running record of what was built and why, so any session (laptop, phone,
or a new Claude chat) can pick up where we left off. Newest first.

## 2026-11-23 — Mobile layout fixes

- The language dropdown is now a custom listbox (native `<select>` lists
  can't be padded). Options have 15px side padding and full keyboard support.
  Phones show the code (EN, HI…), and wider screens show the native name.
- Fixed sideways scrolling on phones. The navbar "Plan Yatra" button showed
  on mobile because `Button`'s own `inline-flex` beat the `hidden` class.
  **Rule: put responsive `hidden`/`lg:block` on a wrapper, not on `Button`.**
- The logo, icon buttons and hero heading are smaller below `sm`. Headings and
  text use `overflow-wrap: break-word` so long Malayalam/Tamil/Telugu words wrap.
- Checked with a headless Chrome audit at 320/360/390px on 23 public and
  dashboard pages, in several languages. No horizontal overflow remains. At
  320px the logo text shows as "Devlok…".

## 2026-11-23 — CSV data dashboard; site now driven by data

- New protected `/dashboard` (login at `/dashboard/login`; users and password
  in `.env.local`: `ayushpathak`, `vikasnehra`). The UI follows the
  https://devlokam-data-forge.lovable.app/ reference: dark sidebar,
  overview, Temples, States & Cities, Festivals, Routes, Import/Export, Site
  Preview. (The user first pointed at devlokam-forge, then asked for the
  data-forge look.)
- CSV uploads are merged into `data/<type>.json`, **the source of truth**.
  Matching is by slug, and empty cells never erase data. The column mapping
  is in `src/content/dataset-schema.json`. Details: [DASHBOARD.md](DASHBOARD.md).
- The public site now reads all data from `data/`: temples (moved from
  `src/content/en/temples.json`), stats, category counts, popular temples
  (`featured` column), states grid and footer regions (with counts),
  festivals, routes. Search gained `festival` and `route` filters.
- Seeded `data/states.json`, `festivals.json` and `routes.json` from the
  old hardcoded home/site content. Hindi data translations moved to
  `src/content/hi/{states,festivals,routes}.json`.
- Tested: auth guard (no cookie, forged cookie), a real upload through the
  Server Action, the site updating right after upload, and CSV/JSON export.
- Open: change the dashboard passwords before launch. Uploads need a
  writable disk (see hosting note). Excel (.xlsx) import is not supported
  (CSV only). There is no "add temple" form; edits go through CSV.

## 2026-11-22 — Localization in all Indian languages

- Added English + 22 scheduled Indian languages. All routes moved under
  `src/app/[lang]/`, and a `src/proxy.js` redirect picks the language from
  the cookie or the browser.
- Content moved to `src/content/en/`. Other languages are partial override
  folders deep-merged over English (`src/lib/merge.js`), so anything not
  translated falls back to English.
- Removed all remaining hardcoded UI text (aria-labels, "Explore",
  pagination, search headings, temple page metadata) into JSON
  (`ui.json`, `pages/search.json`, `pages/temple.json`).
- Language dropdown is in the navbar, just before "Plan Yatra", with a 30px
  gap. (The user rejected a separate top bar.) The navbar's full desktop
  layout now starts at `lg` (1024px) because translated labels are longer.
- Hindi: chrome, home, pages and guides translated. Other languages: nav,
  footer headings, hero. All are AI drafts that need native review.
  Status table: [I18N.md](I18N.md).
- Build: 592 static pages (23 languages).

## 2026-11-21 — UI rebuilt from the Lovable reference

- Recreated https://devlokam-divine-discovery.lovable.app/ in Next.js 16 +
  Tailwind v4: design tokens, home page (10 sections), temple detail,
  pilgrimage guides, search with autocomplete, blog, info pages, planner, 404.
- All content is JSON-driven. Home sections render from the `sections` array.
  Temple page sections render from `pages/temple.json`.
- Temple, guide and blog data was extracted from the reference site's JS
  bundle. Images were copied to `public/images/`.
- Not connected yet: AI yatra planner, newsletter, contact form (opens the
  email app). 3 of the reference site's 7 blog posts live in its database and
  were not available.

## 2026-11-21 — Setup

- Repo: github.com/iayushpathak-dev/devlokam (branch `main`). It is linked to
  the "devlokam" Claude Project so work can be requested from mobile.
- Routes scaffolded to match the reference site.
