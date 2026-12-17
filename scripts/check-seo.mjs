// Build-time SEO check over dist/. Fails the build on errors; prints warnings.
// Errors: missing title/description/h1/lang, canonical or hreflang problems,
// non-reciprocal hreflang, sitemap entries that are missing or noindex, images
// without alt, internal links or #anchors that don't resolve, a missing
// app-ads.txt, and copy the site has decided never to show (see below).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://progresstracker-app.com';
const errors = [];
const warnings = [];

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
});

const WIDE = /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/u;
const decode = (text) => text.replace(/&(amp|lt|gt|quot|#39);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[e]);
const displayWidth = (text) => [...decode(text)].reduce((n, ch) => n + (WIDE.test(ch) ? 2 : 1), 0);
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const urlOf = (file) => {
  const rel = relative(DIST, file).replace(/index\.html$/, '');
  return `${SITE}/${rel}`;
};

const pages = new Map();
const pageHtml = new Map();
for (const file of walk(DIST)) {
  if (file.endsWith('404.html')) continue;
  const html = readFileSync(file, 'utf8');
  const url = urlOf(file);
  const head = html.split('</head>')[0];
  const robots = attr(head.match(/<meta name="robots"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  const page = {
    url,
    lang: html.match(/<html[^>]*lang="([^"]+)"/)?.[1],
    titles: [...head.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => m[1]),
    description: attr(head.match(/<meta name="description"[^>]*>/)?.[0] ?? '', 'content'),
    canonical: attr(head.match(/<link rel="canonical"[^>]*>/)?.[0] ?? '', 'href'),
    alternates: [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => ({ hreflang: m[1], href: m[2] })),
    h1s: (html.match(/<h1[\s>]/g) ?? []).length,
    imgsWithoutAlt: (html.match(/<img(?![^>]*\balt[\s=>])[^>]*>/g) ?? []).length,
    indexable: !robots.includes('noindex'),
  };
  pages.set(url, page);

  const where = relative(DIST, file);
  pageHtml.set(url, html);
  if (!page.lang) errors.push(`${where}: <html> has no lang`);
  if (page.titles.length !== 1 || !page.titles[0]?.trim()) errors.push(`${where}: needs exactly one non-empty <title>`);
  if (!page.description?.trim()) errors.push(`${where}: missing meta description`);
  if (page.h1s !== 1) errors.push(`${where}: has ${page.h1s} <h1> elements`);
  if (page.imgsWithoutAlt) errors.push(`${where}: ${page.imgsWithoutAlt} <img> without alt`);
  if (!page.indexable) continue;

  // Lengths are display widths: a full-width CJK character counts as two, which is
  // roughly how much of a search result snippet it takes up.
  const title = page.titles[0] ?? '';
  const tw = displayWidth(title);
  if (tw > 65) warnings.push(`${where}: title is ${tw} wide`);
  const dl = displayWidth(page.description ?? '');
  if (dl < 70 || dl > 165) warnings.push(`${where}: description is ${dl} wide`);
  if (page.canonical !== url) errors.push(`${where}: canonical ${page.canonical} should be ${url}`);
  if (!page.alternates.some((a) => a.hreflang === 'x-default')) errors.push(`${where}: no x-default hreflang`);
  if (!page.alternates.some((a) => a.href === url)) errors.push(`${where}: hreflang set doesn't include the page itself`);
}

// Reciprocity: every alternate must exist, be indexable and list the same set.
for (const page of pages.values()) {
  if (!page.indexable) continue;
  const key = JSON.stringify(page.alternates.map((a) => `${a.hreflang} ${a.href}`).sort());
  for (const alt of page.alternates) {
    const other = pages.get(alt.href);
    if (!other) { errors.push(`${page.url}: hreflang ${alt.hreflang} points to a missing page ${alt.href}`); continue; }
    if (!other.indexable) errors.push(`${page.url}: hreflang ${alt.hreflang} points to a noindex page`);
    const otherKey = JSON.stringify(other.alternates.map((a) => `${a.hreflang} ${a.href}`).sort());
    if (otherKey !== key) errors.push(`${page.url}: hreflang set differs from ${alt.href}`);
  }
}

// Sitemap: every entry exists and is indexable; every indexable page is listed.
const sitemapPath = join(DIST, 'sitemap.xml');
if (!existsSync(sitemapPath)) errors.push('sitemap.xml missing');
else {
  const locs = [...readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const loc of locs) {
    const page = pages.get(loc);
    if (!page) errors.push(`sitemap: ${loc} has no page`);
    else if (!page.indexable) errors.push(`sitemap: ${loc} is noindex`);
  }
  for (const page of pages.values()) if (page.indexable && !locs.includes(page.url)) errors.push(`sitemap: ${page.url} is indexable but not listed`);
}

// Internal links and anchors: every same-site href points at a built page or
// file, and every #fragment at an id on the target page.
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [url, html] of pageHtml) {
  const body = html.split('</head>')[1] ?? '';
  for (const [, href] of body.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const target = new URL(href, url);
    if (target.origin !== SITE) continue;
    const path = decodeURI(target.pathname);
    const file = path.endsWith('/') ? join(DIST, path, 'index.html') : join(DIST, path);
    if (!existsSync(file)) { errors.push(`${url}: link to ${href} has no page or file`); continue; }
    if (target.hash && path.endsWith('/')) {
      const targetHtml = pageHtml.get(`${SITE}${path}`) ?? readFileSync(file, 'utf8');
      if (!ids(targetHtml).has(decodeURIComponent(target.hash.slice(1)))) errors.push(`${url}: link to ${href} has no matching id`);
    }
  }
}

// Ad networks read /app-ads.txt, so it must ship at that exact path.
if (!existsSync(join(DIST, 'app-ads.txt'))) errors.push('app-ads.txt missing from the build');
// Standard icons: /favicon.ico is fetched without reading the page, the rest are linked from every page.
for (const file of ['favicon.ico', 'favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest']) {
  if (!existsSync(join(DIST, file))) errors.push(`${file} missing from the build`);
}

// Decisions (Dec 2026): the site never mentions the Productivity Bundle, and
// marketing pages never label features as Premium. The Help Center and the
// policies page may name Premium, for restoring purchases and subscription terms.
const BUNDLE = [
  'Productivity Bundle', 'Produktivitätspaket', 'Pack Productivité', 'Paquete de productividad', 'Pacote de Produtividade', '生産性バンドル', '생산성 번들', 'Набор для продуктивности', '效率套装', '效率組合',
  // The app's names for it in the languages added in 9.1 (upgradeBundleTitle).
  'حزمة الإنتاجية', 'Paquet de productivitat', 'Balíček produktivity', 'Produktivitetspakke', 'Πακέτο Παραγωγικότητας', 'Tuottavuuspaketti',
  'חבילת פרודוקטיביות', 'प्रोडक्टिविटी बंडल', 'Produktivitási csomag', 'Paket Produktivitas', 'Pacchetto Produttività', 'Pakej Produktiviti',
  'Productiviteitsbundel', 'Pakiet produktywności', 'Pachetul Productivitate', 'Balík produktivity', 'Produktivitetspaket', 'แพ็กเกจเพิ่มประสิทธิภาพ',
  'Verimlilik Paketi', 'Пакет «Продуктивність»', 'Gói Năng suất', '效率套裝',
];
const PREMIUM = /Premium|プレミアム|프리미엄|Премиум|Преміум|Πρίμιουμ|高级版|高級版|بريميوم|פרימיום|พรีเมียม|प्रीमियम/;
// Help Center pages are recognised by their section (src/views/Support.astro), so every language's slug counts.
const isHelpOrPolicies = (url, html) => new URL(url).pathname === '/policies/' || html.includes('<section class="section help"');
for (const [url, html] of pageHtml) {
  const text = (html.split('<body')[1] ?? '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  const term = BUNDLE.find((t) => text.includes(t));
  if (term) errors.push(`${url}: mentions "${term}"`);
  if (!isHelpOrPolicies(url, html) && PREMIUM.test(text)) errors.push(`${url}: names Premium outside the Help Center and policies`);
}

const indexable = [...pages.values()].filter((p) => p.indexable).length;
console.log(`SEO check: ${pages.size} pages, ${indexable} indexable, ${pages.size - indexable} noindex (drafts or pending translations).`);
for (const w of warnings) console.warn(`  warning  ${w}`);
for (const e of errors) console.error(`  error    ${e}`);
if (errors.length) { console.error(`SEO check failed with ${errors.length} error(s).`); process.exit(1); }
console.log('SEO check passed.');
