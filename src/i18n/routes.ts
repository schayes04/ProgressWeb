// Route table: every page key and its URL path in each locale.
// Latin-script locales get translated slugs; ja, ko, ru and zh use the English
// slugs so links stay readable when shared (Google indexes either form).

import { LOCALES, DEFAULT_LOCALE, localeInfo, type Locale } from './locales';

export type PageKey = 'home' | 'features' | 'whats-new' | 'support' | 'press' | 'policies';

export const PAGE_KEYS: PageKey[] = ['home', 'features', 'whats-new', 'support', 'press', 'policies'];

type Section = Exclude<PageKey, 'home' | 'policies'>;

const EN: Record<Section, string> = { features: 'features', 'whats-new': 'whats-new', support: 'support', press: 'press' };
const DE: Record<Section, string> = { features: 'funktionen', 'whats-new': 'neuigkeiten', support: 'hilfe', press: 'presse' };
const ES: Record<Section, string> = { features: 'funciones', 'whats-new': 'novedades', support: 'ayuda', press: 'prensa' };
const FR: Record<Section, string> = { features: 'fonctionnalites', 'whats-new': 'nouveautes', support: 'aide', press: 'presse' };
const PT_BR: Record<Section, string> = { features: 'recursos', 'whats-new': 'novidades', support: 'ajuda', press: 'imprensa' };

const SLUGS: Record<Locale, Record<Section, string>> = {
  'en-US': EN, 'en-GB': EN, 'en-AU': EN, 'en-CA': EN,
  de: DE, es: ES, 'es-MX': ES, fr: FR, 'fr-CA': FR, 'pt-BR': PT_BR,
  ja: EN, ko: EN, ru: EN, 'zh-Hans': EN, 'zh-Hant': EN,
};

/** Path segments (no locale prefix) for a page in a locale. */
const segments = (key: PageKey, locale: Locale): string[] => {
  if (key === 'home') return [];
  if (key === 'policies') return ['policies'];
  return [SLUGS[locale][key]];
};

/** Pages built only in English. Every locale links to the English page. */
const ENGLISH_ONLY: PageKey[] = ['policies'];

/** Whether a page is built in a locale at all. */
export const isBuilt = (key: PageKey, locale: Locale): boolean =>
  !ENGLISH_ONLY.includes(key) || locale === DEFAULT_LOCALE;

/** Site-relative URL with leading and trailing slash, e.g. /de/funktionen/. */
export const pathFor = (key: PageKey, locale: Locale): string => {
  if (!isBuilt(key, locale)) return pathFor(key, DEFAULT_LOCALE);
  const parts = [localeInfo(locale).prefix, ...segments(key, locale)].filter(Boolean);
  return parts.length ? `/${parts.join('/')}/` : '/';
};

/** Every (locale, key) pair the site builds. */
export const allRoutes = () =>
  LOCALES.flatMap(({ code }) =>
    PAGE_KEYS.filter((key) => isBuilt(key, code)).map((key) => ({ locale: code, key, path: pathFor(key, code) })));
