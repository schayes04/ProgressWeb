// Copies the app's iPhone 6.3" screenshot captures from AppMarketing into the
// site, halved to 603x1311 to fit the iPhone bezel (see src/lib/screens.ts).
//
//   node scripts/import-screens.mjs ~/Developer/AppMarketing/apps/progress/raw
//
// Reads <raw>/<lang>/iphone-6.3/<NN-name>.png for every language folder there
// (AppMarketing's language names match the site's screen folders, with `en`
// for en-US) and writes src/assets/screens/<lang>/<key>.png. Captures that
// don't exist are skipped, so the site keeps drawing a sample for them.
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

// AppMarketing's capture file names (scripts/config.sh SCREENS) → the site's screen keys.
const SCREENS = {
  '01-list': 'list',
  '02-forecast': 'forecast',
  '03-widgets': 'widgets',
  '04-debt': 'debt',
  '05-quick-actions': 'quick-actions',
  '06-water': 'habits',
  '08-due-date': 'due-date',
};
const WIDTH = 603;
const HEIGHT = 1311;

const raw = process.argv[2];
if (!raw || !existsSync(raw)) {
  console.error('usage: node scripts/import-screens.mjs <AppMarketing apps/progress/raw folder>');
  process.exit(64);
}

let written = 0;
for (const lang of readdirSync(raw).sort()) {
  const dir = join(raw, lang, 'iphone-6.3');
  if (!existsSync(dir)) continue;
  const out = join('src', 'assets', 'screens', lang);
  for (const [file, key] of Object.entries(SCREENS)) {
    const source = join(dir, `${file}.png`);
    if (!existsSync(source)) continue;
    mkdirSync(out, { recursive: true });
    await sharp(source)
      .resize(WIDTH, HEIGHT, { kernel: 'lanczos3' })
      .removeAlpha()
      .png({ compressionLevel: 9 })
      .toFile(join(out, `${key}.png`));
    written += 1;
  }
}
console.log(`Wrote ${written} screens.`);
