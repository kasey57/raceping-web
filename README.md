# RacePing Web

Static website for the RacePing Discord bot (Next.js 16 + React 19 + Tailwind CSS 4).
Hosted separately from the bot: this folder is ignored by the bot repo's
`.gitignore` and is meant to live in its own repository.

Landing page, full command reference and bilingual Privacy/Terms pages. Node.js 20.9+ is required; Node.js 24 is used for local verification.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static export is in `out/`. Upload its contents to a static host or serve
that directory locally. `next start` does not serve an `output: 'export'` build.

## Languages

Two languages, all copy in `app/i18n.js`:

- `EN`: default, pages in `app/(en)/`
- `PL`: Polish, pages in `app/(pl)/pl/` under `/pl/`

Each language group has its own root layout, so every static page ships with the
right `<html lang>`. Page content components (`app/*-content.js`) are server
components that take a `lang` prop; client components (`series-tabs`,
`next-race-card`, `commands-filter`, `mobile-menu`, `analytics`) receive their
strings as props and must not import `i18n.js`, so the browser only downloads the
current language. The `EN / PL` link in the header points to the same page in the
other language. The changelog is English only.

## Analytics and cookies

Google Analytics (`app/analytics.js`) loads only after the visitor accepts it in
the cookie banner. The choice is stored in `localStorage`
(`raceping-analytics-consent`); rejecting disables GA and removes the `_ga`
cookies. "Cookie settings" in the footer reopens the banner.

## 404 page

`app/global-not-found.js` (enabled by `experimental.globalNotFound` in
`next.config.js`) renders `out/404.html` in English with a short Polish block.
`robots.txt` and `sitemap.xml` come from `app/robots.js` and `app/sitemap.js`.

## GitHub Pages

This project is ready for GitHub Pages hosting:

1. Create a repo (e.g. `raceping-web`) and push the contents of this folder
   (`raceping-web/`) to its root (including `.github/workflows/deploy.yml`).
2. On GitHub: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` builds and publishes to
   `https://<user>.github.io/raceping-web/`.
4. For a user site (`<user>.github.io`) or a custom domain, set
   `NEXT_PUBLIC_BASE_PATH` to `''` in the workflow instead.

Manual alternative: `npm run build`, then upload the contents of `out/`
(`.nojekyll` included) to any static host.

## Conventions

- English copy (matches the bot's docs).
- Brand color `#e10600` (see `tailwind.config.js` → `brand`).
- The Discord invite URL lives in `app/site.js` (`INVITE_URL`).
- The support CTA below the contact section links to Suppi for supporters in Poland (`SUPPI_URL`) and Buy Me a Coffee for supporters abroad (`BMC_URL`), both in `app/site.js`. The option that fits the page language comes first.
- Hero output is a labelled example. Server membership counts are approximate totals, including bots and overlapping memberships, not unique bot users. The stats script retains the previous file if any server request fails.
- Legal licence and commercial-use decisions require the owner's confirmation; translations do not establish a new licence.
