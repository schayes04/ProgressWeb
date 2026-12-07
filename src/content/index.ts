// Content registry. A locale appears here once its copy is written and reviewed.
// Until then its pages build with the English copy, marked noindex, and are left
// out of sitemaps and hreflang so search engines never see untranslated pages.

import type { Locale } from '../i18n/locales';
import { isBuilt, templateOf, calculatorOf, type PageKey } from '../i18n/routes';
import type { Meta, SiteContent } from './types';
import enUS from './en-US';
import policies from './policies';
import { enGB, enAU, enCA } from './en-variants';
import de from './de';
import es from './es';
import esMX from './es-MX';
import fr from './fr';
import frCA from './fr-CA';
import ja from './ja';
import ko from './ko';
import ptBR from './pt-BR';
import ru from './ru';
import zhHans from './zh-Hans';
import zhHant from './zh-Hant';

const CONTENT: Partial<Record<Locale, SiteContent>> = {
  'en-US': enUS,
  'en-GB': enGB,
  'en-AU': enAU,
  'en-CA': enCA,
  de,
  es,
  'es-MX': esMX,
  fr,
  'fr-CA': frCA,
  ja,
  ko,
  'pt-BR': ptBR,
  ru,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
};

export const hasContent = (locale: Locale): boolean => Boolean(CONTENT[locale]);

/** Copy for a locale, falling back to en-US while a translation is pending. */
export const contentFor = (locale: Locale): SiteContent => CONTENT[locale] ?? enUS;

/** The meta block for a page. */
export const metaFor = (content: SiteContent, key: PageKey): Meta => {
  switch (key) {
    case 'home': return content.home.meta;
    case 'features': return content.features.meta;
    case 'support': return content.support.meta;
    case 'policies': return policies.meta;
    case 'resolutions': return content.resolutions.hub.meta;
    case 'resolutions-guide': return content.resolutions.guide.meta;
    case 'calculators': return content.calculators.hub.meta;
    default: {
      const calculator = calculatorOf(key);
      return calculator ? content.calculators[calculator].meta : content.resolutions.templates[templateOf(key)!].meta;
    }
  }
};

/** A page is published in a locale when that locale has its own copy and the page isn't a draft. */
export const isPublished = (locale: Locale, key: PageKey): boolean => {
  const content = CONTENT[locale];
  if (!content) return false;
  if (!isBuilt(key, locale)) return false;
  return !metaFor(content, key).draft;
};
