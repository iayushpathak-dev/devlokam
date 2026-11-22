@AGENTS.md

# Devlokam — notes for Claude

India's temple discovery portal. Next.js 16 App Router (JavaScript, no TS),
Tailwind CSS v4, `cacheComponents` on. Read these before making changes:

- `docs/WORKLOG.md`: what has been built so far and open items. **Add an
  entry there when you finish a piece of work.**
- `docs/DASHBOARD.md`: the CSV data dashboard and how data reaches the site.
- `docs/I18N.md`: how languages and content work. Follow its rules.
- `README.md`: which file controls what.

## Hard rules

1. **Data comes from `data/*.json`** (temples, cities, states, deities,
   festivals, routes). Those files are the source of truth, filled by CSV
   uploads in `/dashboard`. Never hardcode data lists in components or page
   JSON. Read them through `@/lib/content` (public site) or
   `@/lib/dataset/admin` (dashboard).
2. **No hardcoded user-visible text.** Every string (including aria-labels,
   alt text and metadata) lives in JSON: `src/content/en/*.json` for the site,
   with translations as overrides in `src/content/<locale>/`;
   `src/content/en/dashboard.json` for the dashboard.
3. Public site: import `Link` from `@/components/ui/Link`, never from
   `next/link` (it adds the locale prefix). The dashboard is not localized
   and uses `next/link` or `<a>`.
4. Public pages live under `src/app/[lang]/`, the dashboard under
   `src/app/dashboard/`. Read content with `await getX()` from
   `@/lib/content`, and never import site JSON directly in components.
5. New CSV columns are added in `src/content/dataset-schema.json`, not in
   code.
6. Use logical Tailwind classes (`ms-/me-/ps-/pe-/start-/end-`) so RTL
   languages (Urdu, Kashmiri, Sindhi) work.
7. Run `npx eslint src` and `npm run build` before committing.
8. Commit and push only when the user asks. Pushes go to the personal
   GitHub remote that is already configured. Don't change git credentials or
   global git config. Never commit `.env.local`.
