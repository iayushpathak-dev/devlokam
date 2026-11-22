# Data dashboard and CSV data

The website's data (temples, cities, states, deities, festivals, pilgrimage
routes) comes from CSV uploads made in a protected dashboard. Each CSV type has
one JSON file in `data/`, and **those JSON files are the source of truth**.

## Using it

1. Open `/dashboard`. You'll be sent to `/dashboard/login`.
2. Sign in. Users are set in `.env.local` (see Setup below).
3. Go to **Import/Export**, pick the dataset type, and choose a `.csv` file.
   The result shows how many rows were added, updated, unchanged or skipped,
   and lists row errors.
4. The website updates immediately (its cache is refreshed on upload).
5. **Commit `data/*.json` to git** after uploading, to keep a history and to
   deploy the change.

Dashboard pages (same layout as the `devlokam-data-forge` reference): Dashboard
(stats, quick actions), Temples, States & Cities, Festivals, Routes,
Import/Export (upload, sample CSVs, CSV/JSON download), Site Preview (the live
site in a frame, any language).

## How uploads merge

- Rows are matched on `slug`. If `slug` is empty, a slug is made from `name`.
- New slug → row added. Existing slug → only the **non-empty** cells overwrite
  the saved values. Empty cells never erase data.
- List cells use `|`: `Mangal Aarti 5 AM|Sandhya Aarti 7 PM`. A non-empty list
  cell replaces the whole saved list.
- `name` is required. Rows without it are skipped and reported with their row
  number.
- Headers are flexible: `Aarti Schedule`, `aartiSchedule` and `aarti_schedule`
  all work.
- Cities, states and deities that appear on temple rows are counted
  automatically, even without their own CSV.

### Columns

The full mapping lives in `src/content/dataset-schema.json`: CSV column → field
path → type (`text`, `list`, `number`, `boolean`, `first`). To support a new
column, add one line there. No code changes are needed.

Main temple columns: `name*, slug, deity, state, city, category, featured,
images, description, history, significance, legend, architecture, established,
address, latitude, longitude, timings, aarti_schedule, festivals, rituals,
facilities, local_cuisine, languages, entry_fee, dress_code,
best_time_to_visit, nearest_airport, nearest_railway, how_to_reach,
visit_duration, crowd_info, photography_policy, accessibility, parking,
prasad_info, administration, donation_info, website, phone`.

- `featured` = `yes` puts the temple in "Popular Temples" on the home page.
- `images`: the first image is the card/hero image, and all images are stored
  as a gallery.
- `category` becomes the temple tag (Jyotirlinga, Char Dham, …), which drives
  category counts, guide pages and related temples.

Other types: **cities** (`name, slug, state, description`), **states**
(`name, slug, cities`), **deities** (`name, slug, description`),
**festivals** (`name, slug, month, description, image, temples`),
**routes** (`name, slug, description, states, duration, distance, stops,
temples, image, icon`).

Download a sample CSV for any type from Import/Export.

## Where the website uses the data

| Website part | Data |
|---|---|
| Temple pages `/<lang>/temple/<slug>`, search, temple cards, gallery, related temples, guide "Featured Temples" | `temples.json` |
| Home "Popular Temples" | temples with `featured` = yes (or `templeIds` in `home.json`) |
| Home hero/map stats (`"stat": "temples"`), category card counts (`match` in `home.json`) | counted from the data |
| Home "Temples by State", footer "By Region", search state suggestions | `states.json` + states on temples, with counts |
| Home "Festival Highlights" → `/search?festival=<slug>` | `festivals.json` |
| Home "Pilgrimage Routes" → guide page or `/search?route=<slug>` | `routes.json` |

Section headings and labels still come from `src/content/<locale>/home.json`.
Data translations go in `src/content/<locale>/<type>.json`, keyed by `id`/`slug`
(for example `src/content/hi/festivals.json`). See [I18N.md](I18N.md).

## Setup and security

`.env.local` (never committed; template in `.env.example`):

```
DASHBOARD_USERS=user1:password1,user2:password2
DASHBOARD_SECRET=<64 random hex chars>
```

- Login creates an httpOnly, signed (HMAC-SHA256) session cookie that lasts 7
  days. Changing `DASHBOARD_SECRET` logs everyone out. Removing a user from
  `DASHBOARD_USERS` ends that user's session.
- `src/proxy.js` blocks every `/dashboard/*` page and the export route without
  a valid session. Pages and the upload action check the session again on the
  server.
- Failed logins wait 500 ms. There is no lockout yet.
- Current passwords are the same as the usernames. **Change them in
  `.env.local` before going live.**
- Upload limit: 8 MB per CSV (`maxUploadMb` in the schema; Server Action limit
  is 10 MB in `next.config.mjs`).

## Code map

| File | Role |
|---|---|
| `src/content/dataset-schema.json` | Dataset types, CSV column mapping, dashboard table/filter columns, sample CSVs |
| `src/lib/dataset/csv.js` | CSV parser/writer (quotes, commas, newlines, BOM) |
| `src/lib/dataset/transform.js` | CSV rows → items, merge, export, stats |
| `src/lib/dataset/store.js` | Read (cached with `"use cache"` + tag) / atomic write of `data/*.json` |
| `src/lib/dataset/admin.js` | `requireUser()`, dashboard data with derived states/cities |
| `src/lib/auth/session.js` | Users from env, signed session cookie |
| `src/app/dashboard/actions.js` | `login`, `logout`, `importCsv` Server Actions |
| `src/app/dashboard/(admin)/*` | Dashboard pages (sidebar layout) |
| `src/app/dashboard/export/[type]/route.js` | CSV/JSON download |
| `src/content/en/dashboard.json` | All dashboard text |

## Hosting note

Uploads write files to `data/` on the server's disk, so the site needs a host
with a persistent, writable disk (a VPS, Railway or Render with a disk, or
`next start` on your own machine). On serverless hosts like Vercel the disk is
read-only. There, upload locally, commit `data/*.json`, and redeploy. Moving
the data to a database would remove this limit.

A temple uploaded after the last build renders on demand right away. Its
`<title>` is set by the browser (streamed metadata) until the next build
pre-renders it.
