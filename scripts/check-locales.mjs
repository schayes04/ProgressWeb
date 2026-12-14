// Checks every translation against the English copy before a build:
//
//   node scripts/check-locales.mjs [locale ...]
//
// Each locale's page copy (src/content/<locale>.ts) and interface strings
// (src/i18n/ui.ts) must have the same fields as English, lists of the same
// length, the same script placeholders ({goal}, {n}, …), no build tokens
// English doesn't have ({money:5000}, {distance:83.3}, …) and the same number
// of [text](url) links. A dropped build token or {year}, and strings left in
// English, are listed as warnings. With no arguments it checks
// every locale that has copy; it exits non-zero on any error.
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const entry = `
  import { LOCALES } from './src/i18n/locales';
  import { UI } from './src/i18n/ui';
  import { contentFor, hasContent } from './src/content';
  export { LOCALES, UI, contentFor, hasContent };
`;
const out = await build({ stdin: { contents: entry, resolveDir: root, loader: 'ts' }, bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'error' });
const { LOCALES, UI, contentFor, hasContent } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);

const wanted = process.argv.slice(2);
const english = { content: contentFor('en-US'), ui: UI['en-US'] };
const all = (s) => [...s.matchAll(/\{[a-zA-Z]+(?::[^}]*)?\}/g)].map((m) => m[0]);
/** Placeholders the page script or the build fills with a value: {goal}, {n}, {amount}. */
const placeholders = (s) => all(s).filter((t) => !t.includes(':') && t !== '{year}').sort().join(' ');
/** Build tokens with an amount: {money:5000}, {distance:83.3}, {weight:15|7}. */
const valued = (s) => all(s).filter((t) => t.includes(':'));
const links = (s) => (s.match(/\]\(/g) ?? []).length;
// Strings that may stay as they are in every language: names, units, codes.
const SAME_OK = /^(Progress|Progress Premium|iPhone|iPad|Mac|iCloud|Siri|Shortcuts|App Store|Facebook|Instagram|Mastodon|Widgets|OK)$/;
const hasWords = (s) => /\p{L}{2}/u.test(s.replace(/\{[^}]*\}/g, ''));
/** Identifiers, not copy: anchors and screen keys. */
const IDS = new Set(['id', 'screen']);

let errors = 0;
let warnings = 0;
const err = (where, msg) => { errors++; console.error(`  error    ${where}: ${msg}`); };
const warn = (where, msg) => { warnings++; console.warn(`  warning  ${where}: ${msg}`); };

function compare(en, tr, path, code, englishStrings) {
  if (typeof en === 'string') {
    if (typeof tr !== 'string') return err(code, `${path} should be a string`);
    if (!tr.trim() && en.trim() && !/\.hero(Before|Accent|After)$/.test(path)) return err(code, `${path} is empty`);
    if (placeholders(en) !== placeholders(tr)) err(code, `${path} has placeholders [${placeholders(tr)}], English has [${placeholders(en)}]`);
    const extra = valued(tr).filter((t) => !valued(en).includes(t));
    const dropped = valued(en).filter((t) => !valued(tr).includes(t));
    if (extra.length) err(code, `${path} has tokens English doesn't: ${extra.join(' ')}`);
    if (dropped.length) warn(code, `${path} leaves out ${dropped.join(' ')}`);
    if (en.includes('{year}') !== tr.includes('{year}')) warn(code, `${path} ${en.includes('{year}') ? 'leaves out' : 'adds'} {year}`);
    if (links(en) !== links(tr)) err(code, `${path} has ${links(tr)} links, English has ${links(en)}`);
    if (tr === en && hasWords(en) && !SAME_OK.test(en) && !englishStrings) warn(code, `${path} is still English: "${en.slice(0, 60)}"`);
    return;
  }
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return err(code, `${path} should be a list`);
    if (tr.length !== en.length) err(code, `${path} has ${tr.length} items, English has ${en.length}`);
    en.forEach((v, i) => tr[i] !== undefined && compare(v, tr[i], `${path}[${i}]`, code, englishStrings));
    return;
  }
  if (en && typeof en === 'object') {
    if (!tr || typeof tr !== 'object') return err(code, `${path} should be an object`);
    for (const k of Object.keys(en)) {
      // Optional plural forms (one, few, many…) differ by language; `other` is required.
      if (path.includes('.counts.') && k !== 'other') continue;
      if (!(k in tr)) { err(code, `${path}.${k} is missing`); continue; }
      // Identifiers, the app's own words (which stay as the app shows them where
      // it runs in English) and the sample trackers' app strings may match English.
      const keepsEnglish = englishStrings || IDS.has(k) || (path.endsWith('resolutions') && k === 'app') || (path === 'content' && k === 'demo');
      compare(en[k], tr[k], `${path}.${k}`, code, keepsEnglish);
    }
    for (const k of Object.keys(tr)) if (!(k in en) && !path.includes('.counts.')) err(code, `${path}.${k} isn't in English`);
    return;
  }
  if (typeof en !== typeof tr) err(code, `${path} should be a ${typeof en}`);
}

const codes = wanted.length ? wanted : LOCALES.map((l) => l.code).filter((c) => !c.startsWith('en-') && hasContent(c));
for (const code of codes) {
  const info = LOCALES.find((l) => l.code === code);
  if (!info) { err(code, 'not a site locale'); continue; }
  if (!hasContent(code)) { err(code, 'has no copy yet (its file exports undefined)'); continue; }
  compare(english.content, contentFor(code), 'content', code, false);
  if (UI[code] === english.ui) err(code, 'interface strings are missing (src/i18n/ui)');
  else compare(english.ui, UI[code], 'ui', code, false);
}
console.log(`Locale check: ${codes.length} locale(s), ${errors} error(s), ${warnings} warning(s).`);
if (errors) process.exit(1);
