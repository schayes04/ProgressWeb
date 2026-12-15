// Draws the link preview image for every locale, public/og/<locale>.png
// (1200x630): the app icon, the app's name and the home page headline in the
// locale's language, beside the locale's own tracker list screenshot.
//
//   npm run build && node scripts/og-images.mjs [locale ...]
//
// It reads the headline and app name from the built home pages in dist/, so
// run it after a build, and again whenever the headline or the list
// screenshot changes. It needs Playwright with its Chromium
// (`npm i -g playwright && npx playwright install chromium`). Text uses the
// system fonts; OG_EXTRA_CSS can name a stylesheet with more @font-face rules
// for a machine without the Apple fonts.
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

// Playwright isn't a dependency of the site: load a global install (require honours NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright');

// Site locale, its URL prefix and its screenshot folder (see src/lib/screens.ts).
const LOCALES = [
  ['en-US', '', 'en'], ['en-GB', 'en-gb', 'en-GB'], ['en-AU', 'en-au', 'en-AU'], ['en-CA', 'en-ca', 'en-CA'],
  ['de', 'de', 'de'], ['es', 'es', 'es'], ['es-MX', 'es-mx', 'es-MX'], ['fr', 'fr', 'fr'], ['fr-CA', 'fr-ca', 'fr-CA'],
  ['ja', 'ja', 'ja'], ['ko', 'ko', 'ko'], ['pt-BR', 'pt-br', 'pt-BR'], ['ru', 'ru', 'ru'],
  ['zh-Hans', 'zh-hans', 'zh-Hans'], ['zh-Hant', 'zh-hant', 'zh-Hant'], ['zh-HK', 'zh-hk', 'zh-HK'],
  ['pt-PT', 'pt', 'pt-PT'],
  ...['ar', 'ca', 'cs', 'da', 'el', 'fi', 'fil', 'he', 'hi', 'hu', 'id', 'it', 'ms', 'nb', 'nl', 'pl', 'ro', 'sk', 'sv', 'th', 'tr', 'uk', 'vi'].map((code) => [code, code, code]),
];
// Only locales whose home page is translated (not a noindex English stand-in) get an image.
const ONLY = process.argv.slice(2);

const root = resolve('.');
const file = (path) => pathToFileURL(join(root, path)).href;
const extraCss = process.env.OG_EXTRA_CSS ? `<link rel="stylesheet" href="${pathToFileURL(resolve(process.env.OG_EXTRA_CSS)).href}">` : '';

const page = (lang, dir, appName, headline, screen) => `<!doctype html>
<html lang="${lang}" dir="${dir}"><head><meta charset="utf-8">${extraCss}<style>
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, 'Hiragino Sans', 'PingFang SC',
      'Apple SD Gothic Neo', 'Noto Sans JP', 'Noto Sans KR', 'Noto Sans SC', sans-serif;
    background: linear-gradient(125deg, #1F415B 0%, #1B4C73 45%, #0F66C2 100%);
    color: #fff; position: relative;
  }
  :lang(zh-Hans) body, body:lang(zh-Hans) { font-family: -apple-system, 'PingFang SC', 'Noto Sans SC', Inter, sans-serif; }
  :lang(zh-Hant) body, body:lang(zh-Hant) { font-family: -apple-system, 'PingFang TC', 'Noto Sans TC', Inter, sans-serif; }
  :lang(zh-HK) body, body:lang(zh-HK) { font-family: -apple-system, 'PingFang HK', 'PingFang TC', 'Noto Sans HK', 'Noto Sans TC', Inter, sans-serif; }
  :lang(ko) body, body:lang(ko) { font-family: -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', Inter, sans-serif; }
  :lang(ar) body { font-family: -apple-system, 'SF Arabic', 'Geeza Pro', 'Noto Sans Arabic', Inter, sans-serif; }
  :lang(he) body { font-family: -apple-system, 'SF Hebrew', 'Arial Hebrew', 'Noto Sans Hebrew', Inter, sans-serif; }
  :lang(th) body { font-family: -apple-system, 'Thonburi', 'Noto Sans Thai', Inter, sans-serif; }
  :lang(hi) body { font-family: -apple-system, 'Kohinoor Devanagari', 'Noto Sans Devanagari', Inter, sans-serif; }
  :lang(ar) *, :lang(he) *, :lang(th) *, :lang(hi) * { letter-spacing: 0 !important; }
  :lang(ar) h1, :lang(he) h1, :lang(th) h1, :lang(hi) h1 { line-height: 1.35; }
  /* Right-to-left: the phone moves to the left and the copy to the right. */
  [dir=rtl] .copy { left: auto; right: 72px; }
  [dir=rtl] .phone { left: 60px; }
  .copy { position: absolute; left: 72px; top: 0; bottom: 0; width: 560px; display: flex; flex-direction: column; justify-content: center; }
  .brand { display: flex; align-items: center; gap: 22px; margin-bottom: 34px; }
  .brand img { width: 96px; height: 96px; border-radius: 22px; box-shadow: 0 10px 30px rgba(0, 0, 0, .3); }
  .brand span { font-size: 46px; font-weight: 700; letter-spacing: -.01em; }
  h1 { margin: 0; font-size: 50px; line-height: 1.12; font-weight: 800; letter-spacing: -.02em; text-wrap: balance; }
  h1 em { font-style: normal; color: #A8D5FF; }
  :lang(ja) h1, :lang(ko) h1, :lang(zh-Hans) h1, :lang(zh-Hant) h1, :lang(zh-HK) h1 { letter-spacing: 0; line-height: 1.25; }
  :lang(ja) h1 { word-break: auto-phrase; }
  :lang(ko) h1 { word-break: keep-all; }
  .phone { position: absolute; left: 690px; top: 54px; width: 450px; height: 920px; filter: drop-shadow(0 30px 50px rgba(0, 0, 0, .35)); }
  .phone img { position: absolute; display: block; }
  .phone .screen { left: 24px; top: 23px; width: 402px; height: 874px; border-radius: 52px; }
  .phone .bezel { left: 0; top: 0; width: 450px; height: 920px; }
</style></head><body>
  <div class="copy">
    <div class="brand"><img src="${file('src/assets/brand/icon.png')}" alt=""><span>${appName}</span></div>
    <h1>${headline}</h1>
  </div>
  <div class="phone">
    <img class="screen" src="${file(`src/assets/screens/${screen}/list.png`)}" alt="">
    <img class="bezel" src="${file('src/assets/screens/bezel-iphone.png')}" alt="">
  </div>
</body></html>`;

// The page is written to a file so it can load the icon, screenshot and fonts from disk.
const html = join(mkdtempSync(join(tmpdir(), 'og-')), 'og.html');
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [code, prefix, screen] of LOCALES) {
  if (ONLY.length && !ONLY.includes(code)) continue;
  const home = readFileSync(join('dist', prefix, 'index.html'), 'utf8');
  if (home.includes('content="noindex')) { console.log(`skipped ${code}: not translated yet`); continue; }
  const dir = home.match(/<html[^>]* dir="([^"]*)"/)?.[1] ?? 'ltr';
  const appName = home.match(/<meta property="og:site_name" content="([^"]*)"/)[1];
  const headline = home.match(/<h1>(.*?)<\/h1>/s)[1];
  const lang = home.match(/<html lang="([^"]*)"/)[1];
  if (!existsSync(join('src/assets/screens', screen, 'list.png'))) throw new Error(`no list screenshot for ${code}`);
  writeFileSync(html, page(lang, dir, appName, headline, screen));
  await tab.goto(pathToFileURL(html).href, { waitUntil: 'load' });
  await tab.evaluate(() => document.fonts.ready);
  // A 256-colour palette with dithering keeps each image near 80 kB with no visible banding.
  const shot = await tab.screenshot();
  await sharp(shot).png({ palette: true, quality: 90, dither: 1, compressionLevel: 9 }).toFile(join('public', 'og', `${code}.png`));
  console.log(`public/og/${code}.png`);
}
await browser.close();
