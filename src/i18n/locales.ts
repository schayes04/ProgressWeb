// The 15 site locales: the 12 languages Progress 9.0 ships in (docs/LOCALIZATION.md
// in the app repo), plus English (Australia), English (Canada) and French (Canada),
// which have their own App Store listings. `prefix` is the URL prefix ('' = site
// root). `hreflang` lists every code the locale's pages are announced under; the
// first is the primary one.

export type Locale =
  | 'en-US' | 'en-GB' | 'en-AU' | 'en-CA'
  | 'de' | 'es' | 'es-MX' | 'fr' | 'fr-CA'
  | 'ja' | 'ko' | 'pt-BR' | 'ru'
  | 'zh-Hans' | 'zh-Hant';

export interface LocaleInfo {
  code: Locale;
  /** URL prefix without slashes; '' for the root locale. */
  prefix: string;
  /** Value for <html lang>. */
  htmlLang: string;
  /** hreflang codes; the first is primary. */
  hreflang: string[];
  /** Name of the language in itself, for the language menu. */
  name: string;
  /** App Store storefront (two-letter country code). */
  storefront: string;
  /** Apple's official badge file in src/assets/app-store-badges/{black,white}/. */
  badge: string;
  /** Optional App Store `l` parameter, for storefronts with several languages. */
  storeLang?: string;
  /** Open Graph locale. */
  ogLocale: string;
  /** Script family, for font selection. */
  script: 'latin' | 'cyrillic' | 'cjk';
  /** Currency for the sample trackers, and how many of it go about as far as a dollar (as in the app's onboarding). */
  currency: { code: string; scale: number };
  /** Units for the sample trackers. */
  measures: { distance: 'mile' | 'kilometer'; weight: 'pound' | 'kilogram' };
}

export const DEFAULT_LOCALE: Locale = 'en-US';

const US = { distance: 'mile', weight: 'pound' } as const;
const UK = { distance: 'mile', weight: 'kilogram' } as const;
const METRIC = { distance: 'kilometer', weight: 'kilogram' } as const;

// Plain `es` goes to Mexican Spanish: Apple uses Spanish (Mexico) in every Latin
// American storefront and Spanish (Spain) only in Spain. Plain `pt` goes to Brazil.
export const LOCALES: LocaleInfo[] = [
  { code: 'en-US', prefix: '', htmlLang: 'en-US', hreflang: ['en-US', 'en'], name: 'English (US)', storefront: 'us', badge: 'en-us', ogLocale: 'en_US', script: 'latin', currency: { code: 'USD', scale: 1 }, measures: US },
  { code: 'en-GB', prefix: 'en-gb', htmlLang: 'en-GB', hreflang: ['en-GB'], name: 'English (UK)', storefront: 'gb', badge: 'en-us', ogLocale: 'en_GB', script: 'latin', currency: { code: 'GBP', scale: 1 }, measures: UK },
  { code: 'en-AU', prefix: 'en-au', htmlLang: 'en-AU', hreflang: ['en-AU'], name: 'English (Australia)', storefront: 'au', badge: 'en-us', ogLocale: 'en_AU', script: 'latin', currency: { code: 'AUD', scale: 1 }, measures: METRIC },
  { code: 'en-CA', prefix: 'en-ca', htmlLang: 'en-CA', hreflang: ['en-CA'], name: 'English (Canada)', storefront: 'ca', badge: 'en-us', ogLocale: 'en_CA', script: 'latin', currency: { code: 'CAD', scale: 1 }, measures: METRIC },
  { code: 'de', prefix: 'de', htmlLang: 'de', hreflang: ['de'], name: 'Deutsch', storefront: 'de', badge: 'de-de', ogLocale: 'de_DE', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC },
  { code: 'es', prefix: 'es', htmlLang: 'es-ES', hreflang: ['es-ES'], name: 'Español (España)', storefront: 'es', badge: 'es-es', ogLocale: 'es_ES', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC },
  { code: 'es-MX', prefix: 'es-mx', htmlLang: 'es-MX', hreflang: ['es-MX', 'es'], name: 'Español (México)', storefront: 'mx', badge: 'es-mx', ogLocale: 'es_MX', script: 'latin', currency: { code: 'MXN', scale: 20 }, measures: METRIC },
  { code: 'fr', prefix: 'fr', htmlLang: 'fr', hreflang: ['fr'], name: 'Français', storefront: 'fr', badge: 'fr-fr', ogLocale: 'fr_FR', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC },
  { code: 'fr-CA', prefix: 'fr-ca', htmlLang: 'fr-CA', hreflang: ['fr-CA'], name: 'Français (Canada)', storefront: 'ca', storeLang: 'fr-CA', badge: 'fr-fr', ogLocale: 'fr_CA', script: 'latin', currency: { code: 'CAD', scale: 1 }, measures: METRIC },
  { code: 'ja', prefix: 'ja', htmlLang: 'ja', hreflang: ['ja'], name: '日本語', storefront: 'jp', badge: 'ja-jp', ogLocale: 'ja_JP', script: 'cjk', currency: { code: 'JPY', scale: 100 }, measures: METRIC },
  { code: 'ko', prefix: 'ko', htmlLang: 'ko', hreflang: ['ko'], name: '한국어', storefront: 'kr', badge: 'ko-kr', ogLocale: 'ko_KR', script: 'cjk', currency: { code: 'KRW', scale: 1000 }, measures: METRIC },
  { code: 'pt-BR', prefix: 'pt-br', htmlLang: 'pt-BR', hreflang: ['pt-BR', 'pt'], name: 'Português (Brasil)', storefront: 'br', badge: 'pt-br', ogLocale: 'pt_BR', script: 'latin', currency: { code: 'BRL', scale: 5 }, measures: METRIC },
  { code: 'ru', prefix: 'ru', htmlLang: 'ru', hreflang: ['ru'], name: 'Русский', storefront: 'ru', badge: 'ru-ru', ogLocale: 'ru_RU', script: 'cyrillic', currency: { code: 'RUB', scale: 100 }, measures: METRIC },
  { code: 'zh-Hans', prefix: 'zh-hans', htmlLang: 'zh-Hans', hreflang: ['zh-Hans'], name: '简体中文', storefront: 'cn', badge: 'zh-cn', ogLocale: 'zh_CN', script: 'cjk', currency: { code: 'CNY', scale: 5 }, measures: METRIC },
  { code: 'zh-Hant', prefix: 'zh-hant', htmlLang: 'zh-Hant', hreflang: ['zh-Hant'], name: '繁體中文', storefront: 'tw', badge: 'zh-tw', ogLocale: 'zh_TW', script: 'cjk', currency: { code: 'TWD', scale: 30 }, measures: METRIC },
];

export const localeInfo = (code: Locale): LocaleInfo => {
  const info = LOCALES.find((l) => l.code === code);
  if (!info) throw new Error(`Unknown locale ${code}`);
  return info;
};

export const APP_STORE_ID = '1548213909';

/** App Store product page for a locale's storefront. No campaign tokens, by decision. */
export const appStoreUrl = (code: Locale): string => {
  const { storefront, storeLang } = localeInfo(code);
  const url = `https://apps.apple.com/${storefront}/app/progress-goal-habit-tracker/id${APP_STORE_ID}`;
  return storeLang ? `${url}?l=${storeLang}` : url;
};
