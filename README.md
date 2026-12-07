# progresstracker-app.com

The website for Progress, the goal and habit tracker for iPhone, iPad and Mac. It's a static [Astro](https://astro.build) site served by Cloudflare Workers (static assets only), built the same way as recurrence-app.com.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # builds dist/, then runs the SEO check
```

Use Node 24 (`.nvmrc`).

## How it's organized

| Path | What it holds |
|---|---|
| `src/i18n/locales.ts` | The 15 locales: URL prefix, hreflang codes, App Store storefront, badge, currency and units |
| `src/i18n/routes.ts` | Every page key and its translated URL in each locale |
| `src/i18n/ui.ts` | Navigation, footer and button text |
| `src/content/` | Page copy, one file per language. `en-US.ts` is the source; `en-variants.ts` derives en-GB, en-AU and en-CA, and `fr-CA.ts` derives from `fr.ts`; `policies.ts` is English only |
| `src/views/` | One template per page type |
| `src/assets/screens/<locale>/` | App screenshots (603 × 1311, framed at build time) |
| `public/` | Files served as-is: `_redirects`, `_headers`, `app-ads.txt`, icons, link preview images and the press kit |
| `scripts/check-seo.mjs` | Fails the build on SEO problems, broken internal links, a missing `app-ads.txt` or copy the site never shows |

## Languages

English (US) is at the root, and every other locale has a folder: `/en-gb/`, `/en-au/`, `/en-ca/`, `/de/`, `/es/` (Spain), `/es-mx/`, `/fr/`, `/fr-ca/`, `/ja/`, `/ko/`, `/pt-br/`, `/ru/`, `/zh-hans/` and `/zh-hant/`. Plain `es` points search engines at the Mexican pages and plain `pt` at Brazil's.

All 15 locales are published. A locale is published once its copy is registered in `src/content/index.ts`; a new one builds with English copy, marked noindex and left out of the sitemap and hreflang, until it is. Terms, voice and the app's name in each language follow `docs/TRANSLATION_GLOSSARY.md` in the app repo, and each file's header notes its conventions and the App Store search terms it draws on. When the English copy changes, change every language file with it.

## New Year’s resolution pages

The hub (`/new-years-resolutions/`), the guide and one page per goal template live under `resolutions` in each language file, with the copy in `src/content/resolutions/<locale>.ts`. `src/lib/resolutions.ts` holds each template’s numbers (target, due date, reset, quick actions) and fills these tokens per locale at build time, so the copy never hardcodes a currency, unit or year:

| Token | Becomes |
|---|---|
| `{year}` | The resolution year: next year from October on |
| `{money:N}` | N times the locale’s currency scale, in its currency |
| `{distance:N}` | N miles or kilometres, by locale |
| `{weight:lb\|kg}` | The pound or kilogram figure, by locale |
| `{volume:oz\|ml}` | The fluid-ounce figure where weight is in pounds, otherwise millilitres (litres from 1,000 ml) |
| `{n:N}` | A plain number in the locale’s format |
| `{date:MM-DD}` | Month and day in the resolution year |

The setup card on each template uses the app’s own Add Tracker wording (`app` in each resolutions file, from the app’s string catalog). The pages join the sitemap like any other route. The article date for the guide is set in `src/lib/seo.ts`.

## Free calculators

Six calculators (savings goal, debt payoff, reading goal, running goal, water intake, weight goal) and a hub at `/calculators/` (translated slugs in `src/i18n/routes.ts`), listed under “Free tools” in the footer. Each one links to its resolution template and back.

| Path | What it holds |
|---|---|
| `src/content/calculators/<locale>.ts` | Page copy, FAQs and result sentences. Page copy can use the resolution tokens above; result sentences keep `{placeholders}` that the page script fills in |
| `src/lib/calculators.ts` | The math: dates, the savings plan (monthly interest), snowball and avalanche payoff, reading, running (10% a week build-up), water (33 ml/kg, +350 ml per 30 minutes of exercise, +500 ml for heat) and weight |
| `src/scripts/calculator.ts` | The page script: reads the form, formats results with `Intl` in the page’s language, and fills the Add Tracker card |
| `src/views/Calculator.astro`, `Calculators.astro` | The calculator page and the hub |

Results are computed in the browser and never leave it. Plurals follow `Intl.PluralRules`, so a language with more forms (Russian) lists `one`, `few`, `many` and `other`.

## Screenshots

Each screen in `src/content/types.ts` (`ScreenKey`) is looked up in the page's locale folder, then its base language, then `en`. A screen with no capture anywhere is drawn instead, using the app's screenshot demo trackers in the page's language. The captures come from the app's screenshot demo in AppMarketing. To bring in new ones, run

```sh
node scripts/import-screens.mjs ~/Developer/AppMarketing/apps/progress/raw
```

It halves each iPhone 6.3" capture to 603 × 1311 and saves it as `src/assets/screens/<locale>/<screen>.png` (`en` for US English). The capture names it reads are listed at the top of the script.

Link previews (`public/og/<locale>.png`, 1200 × 630) show each locale's home headline beside its tracker list. Redraw them after a build whenever either changes: `node scripts/og-images.mjs` (it needs Playwright installed globally).

The press kit (`public/press/Progress_Press_Kit.zip`) holds a one-page fact sheet, the app icon, a banner, the App Store header art, the English iPhone captures and the English 9.0 App Store images for iPhone, iPad and Mac, without the ratings frame. Keep it under 25 MiB, Cloudflare's limit for a single static file, and keep prices and free-versus-Premium out of it, as on the site.

## Rules for the copy

- Never label features as free or Premium, and never print prices.
- Never mention the Productivity Bundle.
- No analytics and no App Store campaign tokens.

## Deploy

The `progress-web` Worker is connected to this repo through Workers Builds. Every push runs `npm run build`; `main` then deploys with `npx wrangler deploy`, and other branches get a preview URL from `npx wrangler preview`. `wrangler.jsonc` holds the settings: the `dist` directory, trailing-slash and 404 handling, and both custom domains, whose DNS records Cloudflare manages. `public/_headers` marks every `workers.dev` hostname noindex, and the `www` to apex redirect is a zone Redirect Rule.

The custom domains in `wrangler.jsonc` are attached on deploy, and a hostname that still has other DNS records fails the deploy. When moving the domains from another host, delete their old records just before the deploy that attaches them.

To check a build locally the way Cloudflare serves it, with the headers, redirects and 404 page, run `npm run build` and then `npm run preview`.
