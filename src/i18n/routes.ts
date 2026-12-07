// Route table: every page key and its URL path in each locale.
// Latin-script locales get translated slugs; ja, ko, ru and zh use the English
// slugs so links stay readable when shared (Google indexes either form).

import { LOCALES, DEFAULT_LOCALE, localeInfo, type Locale } from './locales';
import type { TemplateKey } from '../content/types';

export const TEMPLATE_KEYS: TemplateKey[] = ['savings', 'debt', 'reading', 'running', 'water', 'weight', 'habits'];

/** The New Year's resolution pages: the tracker (hub), the guide and one page per template, all under the hub's path. */
export type ResolutionKey = 'resolutions' | 'resolutions-guide' | `resolution-${TemplateKey}`;

export type PageKey = 'home' | 'features' | 'support' | 'policies' | ResolutionKey;

export const templatePage = (key: TemplateKey): ResolutionKey => `resolution-${key}`;

export const RESOLUTION_KEYS: ResolutionKey[] = ['resolutions', 'resolutions-guide', ...TEMPLATE_KEYS.map(templatePage)];

export const PAGE_KEYS: PageKey[] = ['home', 'features', 'support', 'policies', ...RESOLUTION_KEYS];

export const isResolutionPage = (key: PageKey | undefined): key is ResolutionKey => Boolean(key?.startsWith('resolution'));

/** The template a page is for, if it's a template page. */
export const templateOf = (key: PageKey): TemplateKey | undefined =>
  key.startsWith('resolution-') ? (key.slice('resolution-'.length) as TemplateKey) : undefined;

interface Slugs {
  features: string;
  support: string;
  resolutions: string;
  guide: string;
  templates: Record<TemplateKey, string>;
}

const EN: Slugs = {
  features: 'features', support: 'support', resolutions: 'new-years-resolutions', guide: 'how-to-keep',
  templates: { savings: 'save-money', debt: 'pay-off-debt', reading: 'read-more-books', running: 'running', water: 'drink-more-water', weight: 'lose-weight', habits: 'build-a-habit' },
};
const DE: Slugs = {
  features: 'funktionen', support: 'hilfe', resolutions: 'neujahrsvorsaetze', guide: 'durchhalten',
  templates: { savings: 'geld-sparen', debt: 'schulden-abbezahlen', reading: 'mehr-lesen', running: 'laufen', water: 'mehr-wasser-trinken', weight: 'abnehmen', habits: 'gewohnheit-aufbauen' },
};
// Spain and Mexico share slugs except where the app (es vs es-419) and everyday
// usage differ: saldar/pagar deudas, beber/tomar agua, perder/bajar de peso.
const ES: Slugs = {
  features: 'funciones', support: 'ayuda', resolutions: 'propositos-de-ano-nuevo', guide: 'como-cumplirlos',
  templates: { savings: 'ahorrar-dinero', debt: 'saldar-deudas', reading: 'leer-mas', running: 'correr', water: 'beber-mas-agua', weight: 'perder-peso', habits: 'crear-un-habito' },
};
const ES_MX: Slugs = { ...ES, templates: { ...ES.templates, debt: 'pagar-deudas', water: 'tomar-mas-agua', weight: 'bajar-de-peso' } };
const FR: Slugs = {
  features: 'fonctionnalites', support: 'aide', resolutions: 'resolutions-du-nouvel-an', guide: 'comment-les-tenir',
  templates: { savings: 'economiser', debt: 'rembourser-ses-dettes', reading: 'lire-plus', running: 'course-a-pied', water: 'boire-plus-d-eau', weight: 'perdre-du-poids', habits: 'prendre-une-habitude' },
};
const PT_BR: Slugs = {
  features: 'recursos', support: 'ajuda', resolutions: 'metas-de-ano-novo', guide: 'como-cumprir',
  templates: { savings: 'economizar-dinheiro', debt: 'quitar-dividas', reading: 'ler-mais', running: 'corrida', water: 'beber-mais-agua', weight: 'perder-peso', habits: 'criar-um-habito' },
};

const SLUGS: Record<Locale, Slugs> = {
  'en-US': EN, 'en-GB': EN, 'en-AU': EN, 'en-CA': EN,
  de: DE, es: ES, 'es-MX': ES_MX, fr: FR, 'fr-CA': FR, 'pt-BR': PT_BR,
  ja: EN, ko: EN, ru: EN, 'zh-Hans': EN, 'zh-Hant': EN,
};

/** Path segments (no locale prefix) for a page in a locale. */
const segments = (key: PageKey, locale: Locale): string[] => {
  const slugs = SLUGS[locale];
  if (key === 'home') return [];
  if (key === 'policies') return ['policies'];
  if (key === 'features' || key === 'support') return [slugs[key]];
  if (key === 'resolutions') return [slugs.resolutions];
  if (key === 'resolutions-guide') return [slugs.resolutions, slugs.guide];
  return [slugs.resolutions, slugs.templates[templateOf(key)!]];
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
