// Content registry. A locale appears here once its copy is written and reviewed.
// Until then its pages build with the English copy, marked noindex, and are left
// out of sitemaps and hreflang so search engines never see untranslated pages.

import type { Locale } from '../i18n/locales';
import { isBuilt, type PageKey } from '../i18n/routes';
import type { Meta, SiteContent } from './types';
import enUS from './en-US';
import policies from './policies';
import { enGB, enAU, enCA } from './en-variants';

const CONTENT: Partial<Record<Locale, SiteContent>> = {
  'en-US': enUS,
  'en-GB': enGB,
  'en-AU': enAU,
  'en-CA': enCA,
};

export const hasContent = (locale: Locale): boolean => Boolean(CONTENT[locale]);

/** Copy for a locale, falling back to en-US while a translation is pending. */
export const contentFor = (locale: Locale): SiteContent => CONTENT[locale] ?? enUS;

/** The meta block for a page. */
export const metaFor = (content: SiteContent, key: PageKey): Meta => {
  switch (key) {
    case 'home': return content.home.meta;
    case 'features': return content.features.meta;
    case 'whats-new': return content.whatsNew.meta;
    case 'support': return content.support.meta;
    case 'press': return content.press.meta;
    case 'policies': return policies.meta;
  }
};

/** A page is published in a locale when that locale has its own copy and the page isn't a draft. */
export const isPublished = (locale: Locale, key: PageKey): boolean => {
  const content = CONTENT[locale];
  if (!content) return false;
  if (!isBuilt(key, locale)) return false;
  return !metaFor(content, key).draft;
};
