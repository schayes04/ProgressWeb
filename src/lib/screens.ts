// App screenshots by key: raw iPhone 6.3" captures (1206x2622) halved to
// 603x1311 and framed at render time with the same iPhone bezel as Recurrence.
// Captures live in src/assets/screens/<site locale>/<key>.png, with `en` for
// en-US. A locale without a capture uses its base language's, then English's,
// which is what the app itself shows in the languages it isn't translated into.
// A screen nobody has captured yet returns undefined, and the page draws a
// sample tracker instead.
//
// The captures come from the app's screenshot demo, through AppMarketing's
// apps/progress/raw/<lang>/iphone-6.3/: run scripts/import-screens.mjs.
import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n/locales';
import type { ScreenKey } from '../content/types';

const files = import.meta.glob<ImageMetadata>('../assets/screens/*/*.png', { eager: true, import: 'default' });

const FALLBACKS: Partial<Record<Locale, string[]>> = {
  'en-GB': ['en-GB'],
  'en-AU': ['en-AU', 'en-GB'],
  'en-CA': ['en-CA'],
  'fr-CA': ['fr-CA', 'fr'],
  'es-MX': ['es-MX', 'es'],
  es: ['es', 'es-MX'],
  // The app has no European Portuguese: iOS shows its Brazilian Portuguese.
  'pt-PT': ['pt-PT', 'pt-BR'],
};

const folders = (locale: Locale): string[] => {
  const own = FALLBACKS[locale] ?? (locale === 'en-US' ? [] : [locale]);
  return [...own, 'en'];
};

/** The locale's own capture, its base language's, or English's; undefined if none exists. */
export const screenFor = (key: ScreenKey, locale: Locale): ImageMetadata | undefined => {
  for (const folder of folders(locale)) {
    const file = files[`../assets/screens/${folder}/${key}.png`];
    if (file) return file;
  }
  return undefined;
};
