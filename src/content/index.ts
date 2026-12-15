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
import zhHK from './zh-HK';
import ar from './ar';
import ca from './ca';
import cs from './cs';
import da from './da';
import el from './el';
import fi from './fi';
import fil from './fil';
import he from './he';
import hi from './hi';
import hu from './hu';
import id from './id';
import it from './it';
import ms from './ms';
import nb from './nb';
import nl from './nl';
import pl from './pl';
import ptPT from './pt-PT';
import ro from './ro';
import sk from './sk';
import sv from './sv';
import th from './th';
import tr from './tr';
import uk from './uk';
import vi from './vi';

// A locale whose file still exports undefined is left out until its copy is written.
const CONTENT: Partial<Record<Locale, SiteContent | undefined>> = {
  'en-US': enUS,
  'en-GB': enGB,
  'en-AU': enAU,
  'en-CA': enCA,
  ar,
  ca,
  cs,
  da,
  de,
  el,
  es,
  'es-MX': esMX,
  fi,
  fil,
  fr,
  'fr-CA': frCA,
  he,
  hi,
  hu,
  id,
  it,
  ja,
  ko,
  ms,
  nb,
  nl,
  pl,
  'pt-BR': ptBR,
  'pt-PT': ptPT,
  ro,
  ru,
  sk,
  sv,
  th,
  tr,
  uk,
  vi,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  'zh-HK': zhHK,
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
