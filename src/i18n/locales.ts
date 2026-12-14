// The 39 site locales: the 12 languages Progress 9.0 ships in (docs/LOCALIZATION.md
// in the app repo), English (Australia), English (Canada) and French (Canada),
// which have their own App Store listings, and from December 2026 the other
// languages of the Countdowns site (Stephen's call: publish them even though the
// app itself isn't translated into them; `appLanguage` says what the app shows).
// `prefix` is the URL prefix ('' = site root). `hreflang` lists every code the
// locale's pages are announced under; the first is the primary one.

export type Locale =
  | 'en-US' | 'en-GB' | 'en-AU' | 'en-CA'
  | 'ar' | 'ca' | 'cs' | 'da' | 'de' | 'el' | 'es' | 'es-MX' | 'fi' | 'fil' | 'fr' | 'fr-CA'
  | 'he' | 'hi' | 'hu' | 'id' | 'it' | 'ja' | 'ko' | 'ms' | 'nb' | 'nl' | 'pl' | 'pt-BR' | 'pt-PT'
  | 'ro' | 'ru' | 'sk' | 'sv' | 'th' | 'tr' | 'uk' | 'vi'
  | 'zh-Hans' | 'zh-Hant';

/** Writing systems with their own font stack (and Inter subsets to preload). */
export type Script = 'latin' | 'cyrillic' | 'greek' | 'cjk' | 'arabic' | 'hebrew' | 'thai' | 'devanagari';

export interface LocaleInfo {
  code: Locale;
  /** URL prefix without slashes; '' for the root locale. */
  prefix: string;
  /** Value for <html lang>. */
  htmlLang: string;
  /** Text direction. */
  dir: 'ltr' | 'rtl';
  /** Locale for Intl number and date formatting, when it differs from htmlLang (Thai pages use the Gregorian calendar, like the {year} in their copy). */
  intl?: string;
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
  script: Script;
  /** Extra Inter subsets the language needs (accented Latin, Vietnamese), preloaded with the basic Latin one. */
  inter?: ('latin-ext' | 'vietnamese')[];
  /**
   * The language the app's own screens are in for this locale. Undefined: the
   * locale's own language. Otherwise the app falls back to this one (iOS picks
   * Brazilian Portuguese in Portugal, and English where the app has no
   * translation), so screenshots, the drawn Add Tracker card and the Help
   * Center name the app's buttons as the app shows them.
   */
  appLanguage?: 'en' | 'pt-BR';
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
// American storefront and Spanish (Spain) only in Spain. Plain `pt` goes to Brazil,
// and Portugal has its own pt-PT pages. Storefronts are the language's main
// country; `storeLang` picks the store's language where that storefront has two.
export const LOCALES: LocaleInfo[] = [
  { code: 'en-US', prefix: '', htmlLang: 'en-US', dir: 'ltr', hreflang: ['en-US', 'en'], name: 'English (US)', storefront: 'us', badge: 'en-us', ogLocale: 'en_US', script: 'latin', currency: { code: 'USD', scale: 1 }, measures: US },
  { code: 'en-GB', prefix: 'en-gb', htmlLang: 'en-GB', dir: 'ltr', hreflang: ['en-GB'], name: 'English (UK)', storefront: 'gb', badge: 'en-us', ogLocale: 'en_GB', script: 'latin', currency: { code: 'GBP', scale: 1 }, measures: UK },
  { code: 'en-AU', prefix: 'en-au', htmlLang: 'en-AU', dir: 'ltr', hreflang: ['en-AU'], name: 'English (Australia)', storefront: 'au', badge: 'en-us', ogLocale: 'en_AU', script: 'latin', currency: { code: 'AUD', scale: 1 }, measures: METRIC },
  { code: 'en-CA', prefix: 'en-ca', htmlLang: 'en-CA', dir: 'ltr', hreflang: ['en-CA'], name: 'English (Canada)', storefront: 'ca', badge: 'en-us', ogLocale: 'en_CA', script: 'latin', currency: { code: 'CAD', scale: 1 }, measures: METRIC },
  { code: 'ar', prefix: 'ar', htmlLang: 'ar', dir: 'rtl', hreflang: ['ar'], name: 'العربية', storefront: 'sa', storeLang: 'ar', badge: 'ar-ar', ogLocale: 'ar_AR', script: 'arabic', currency: { code: 'SAR', scale: 4 }, measures: METRIC, appLanguage: 'en' },
  { code: 'ca', prefix: 'ca', htmlLang: 'ca', dir: 'ltr', hreflang: ['ca'], name: 'Català', storefront: 'es', storeLang: 'ca', badge: 'ca-es', ogLocale: 'ca_ES', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC, appLanguage: 'en' },
  { code: 'cs', prefix: 'cs', htmlLang: 'cs', dir: 'ltr', hreflang: ['cs'], name: 'Čeština', storefront: 'cz', badge: 'cs-cz', ogLocale: 'cs_CZ', script: 'latin', currency: { code: 'CZK', scale: 20 }, measures: METRIC, inter: ['latin-ext'], appLanguage: 'en' },
  { code: 'da', prefix: 'da', htmlLang: 'da', dir: 'ltr', hreflang: ['da'], name: 'Dansk', storefront: 'dk', badge: 'da-dk', ogLocale: 'da_DK', script: 'latin', currency: { code: 'DKK', scale: 7 }, measures: METRIC, appLanguage: 'en' },
  { code: 'de', prefix: 'de', htmlLang: 'de', dir: 'ltr', hreflang: ['de'], name: 'Deutsch', storefront: 'de', badge: 'de-de', ogLocale: 'de_DE', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC },
  { code: 'el', prefix: 'el', htmlLang: 'el', dir: 'ltr', hreflang: ['el'], name: 'Ελληνικά', storefront: 'gr', badge: 'el-gr', ogLocale: 'el_GR', script: 'greek', currency: { code: 'EUR', scale: 1 }, measures: METRIC, appLanguage: 'en' },
  { code: 'es', prefix: 'es', htmlLang: 'es-ES', dir: 'ltr', hreflang: ['es-ES'], name: 'Español (España)', storefront: 'es', badge: 'es-es', ogLocale: 'es_ES', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC },
  { code: 'es-MX', prefix: 'es-mx', htmlLang: 'es-MX', dir: 'ltr', hreflang: ['es-MX', 'es'], name: 'Español (México)', storefront: 'mx', badge: 'es-mx', ogLocale: 'es_MX', script: 'latin', currency: { code: 'MXN', scale: 20 }, measures: METRIC },
  { code: 'fi', prefix: 'fi', htmlLang: 'fi', dir: 'ltr', hreflang: ['fi'], name: 'Suomi', storefront: 'fi', badge: 'fi-fi', ogLocale: 'fi_FI', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC, appLanguage: 'en' },
  { code: 'fil', prefix: 'fil', htmlLang: 'fil', dir: 'ltr', hreflang: ['fil'], name: 'Filipino', storefront: 'ph', badge: 'tl-ph', ogLocale: 'tl_PH', script: 'latin', currency: { code: 'PHP', scale: 50 }, measures: METRIC, appLanguage: 'en' },
  { code: 'fr', prefix: 'fr', htmlLang: 'fr', dir: 'ltr', hreflang: ['fr'], name: 'Français', storefront: 'fr', badge: 'fr-fr', ogLocale: 'fr_FR', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC },
  { code: 'fr-CA', prefix: 'fr-ca', htmlLang: 'fr-CA', dir: 'ltr', hreflang: ['fr-CA'], name: 'Français (Canada)', storefront: 'ca', storeLang: 'fr-CA', badge: 'fr-fr', ogLocale: 'fr_CA', script: 'latin', currency: { code: 'CAD', scale: 1 }, measures: METRIC },
  { code: 'he', prefix: 'he', htmlLang: 'he', dir: 'rtl', hreflang: ['he'], name: 'עברית', storefront: 'il', storeLang: 'he', badge: 'he-il', ogLocale: 'he_IL', script: 'hebrew', currency: { code: 'ILS', scale: 4 }, measures: METRIC, appLanguage: 'en' },
  { code: 'hi', prefix: 'hi', htmlLang: 'hi', dir: 'ltr', hreflang: ['hi'], name: 'हिन्दी', storefront: 'in', storeLang: 'hi', badge: 'hi-in', ogLocale: 'hi_IN', script: 'devanagari', currency: { code: 'INR', scale: 80 }, measures: METRIC, appLanguage: 'en' },
  { code: 'hu', prefix: 'hu', htmlLang: 'hu', dir: 'ltr', hreflang: ['hu'], name: 'Magyar', storefront: 'hu', badge: 'hu-hu', ogLocale: 'hu_HU', script: 'latin', currency: { code: 'HUF', scale: 300 }, measures: METRIC, inter: ['latin-ext'], appLanguage: 'en' },
  { code: 'id', prefix: 'id', htmlLang: 'id', dir: 'ltr', hreflang: ['id'], name: 'Bahasa Indonesia', storefront: 'id', badge: 'id-id', ogLocale: 'id_ID', script: 'latin', currency: { code: 'IDR', scale: 15000 }, measures: METRIC, appLanguage: 'en' },
  { code: 'it', prefix: 'it', htmlLang: 'it', dir: 'ltr', hreflang: ['it'], name: 'Italiano', storefront: 'it', badge: 'it-it', ogLocale: 'it_IT', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC, appLanguage: 'en' },
  { code: 'ja', prefix: 'ja', htmlLang: 'ja', dir: 'ltr', hreflang: ['ja'], name: '日本語', storefront: 'jp', badge: 'ja-jp', ogLocale: 'ja_JP', script: 'cjk', currency: { code: 'JPY', scale: 100 }, measures: METRIC },
  { code: 'ko', prefix: 'ko', htmlLang: 'ko', dir: 'ltr', hreflang: ['ko'], name: '한국어', storefront: 'kr', badge: 'ko-kr', ogLocale: 'ko_KR', script: 'cjk', currency: { code: 'KRW', scale: 1000 }, measures: METRIC },
  { code: 'ms', prefix: 'ms', htmlLang: 'ms', dir: 'ltr', hreflang: ['ms'], name: 'Bahasa Melayu', storefront: 'my', storeLang: 'ms', badge: 'ms-my', ogLocale: 'ms_MY', script: 'latin', currency: { code: 'MYR', scale: 4 }, measures: METRIC, appLanguage: 'en' },
  { code: 'nb', prefix: 'nb', htmlLang: 'nb', dir: 'ltr', hreflang: ['nb'], name: 'Norsk bokmål', storefront: 'no', badge: 'no-no', ogLocale: 'nb_NO', script: 'latin', currency: { code: 'NOK', scale: 10 }, measures: METRIC, appLanguage: 'en' },
  { code: 'nl', prefix: 'nl', htmlLang: 'nl', dir: 'ltr', hreflang: ['nl'], name: 'Nederlands', storefront: 'nl', badge: 'nl-nl', ogLocale: 'nl_NL', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC, appLanguage: 'en' },
  { code: 'pl', prefix: 'pl', htmlLang: 'pl', dir: 'ltr', hreflang: ['pl'], name: 'Polski', storefront: 'pl', badge: 'pl-pl', ogLocale: 'pl_PL', script: 'latin', currency: { code: 'PLN', scale: 4 }, measures: METRIC, inter: ['latin-ext'], appLanguage: 'en' },
  { code: 'pt-BR', prefix: 'pt-br', htmlLang: 'pt-BR', dir: 'ltr', hreflang: ['pt-BR', 'pt'], name: 'Português (Brasil)', storefront: 'br', badge: 'pt-br', ogLocale: 'pt_BR', script: 'latin', currency: { code: 'BRL', scale: 5 }, measures: METRIC },
  { code: 'pt-PT', prefix: 'pt', htmlLang: 'pt-PT', dir: 'ltr', hreflang: ['pt-PT'], name: 'Português (Portugal)', storefront: 'pt', badge: 'pt-pt', ogLocale: 'pt_PT', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC, appLanguage: 'pt-BR' },
  { code: 'ro', prefix: 'ro', htmlLang: 'ro', dir: 'ltr', hreflang: ['ro'], name: 'Română', storefront: 'ro', badge: 'ro-ro', ogLocale: 'ro_RO', script: 'latin', currency: { code: 'RON', scale: 5 }, measures: METRIC, inter: ['latin-ext'], appLanguage: 'en' },
  { code: 'ru', prefix: 'ru', htmlLang: 'ru', dir: 'ltr', hreflang: ['ru'], name: 'Русский', storefront: 'ru', badge: 'ru-ru', ogLocale: 'ru_RU', script: 'cyrillic', currency: { code: 'RUB', scale: 100 }, measures: METRIC },
  { code: 'sk', prefix: 'sk', htmlLang: 'sk', dir: 'ltr', hreflang: ['sk'], name: 'Slovenčina', storefront: 'sk', badge: 'sk-sk', ogLocale: 'sk_SK', script: 'latin', currency: { code: 'EUR', scale: 1 }, measures: METRIC, inter: ['latin-ext'], appLanguage: 'en' },
  { code: 'sv', prefix: 'sv', htmlLang: 'sv', dir: 'ltr', hreflang: ['sv'], name: 'Svenska', storefront: 'se', badge: 'sv-se', ogLocale: 'sv_SE', script: 'latin', currency: { code: 'SEK', scale: 10 }, measures: METRIC, appLanguage: 'en' },
  { code: 'th', prefix: 'th', htmlLang: 'th', dir: 'ltr', hreflang: ['th'], name: 'ไทย', storefront: 'th', intl: 'th-u-ca-gregory', badge: 'th-th', ogLocale: 'th_TH', script: 'thai', currency: { code: 'THB', scale: 30 }, measures: METRIC, appLanguage: 'en' },
  { code: 'tr', prefix: 'tr', htmlLang: 'tr', dir: 'ltr', hreflang: ['tr'], name: 'Türkçe', storefront: 'tr', badge: 'tr-tr', ogLocale: 'tr_TR', script: 'latin', currency: { code: 'TRY', scale: 40 }, measures: METRIC, inter: ['latin-ext'], appLanguage: 'en' },
  { code: 'uk', prefix: 'uk', htmlLang: 'uk', dir: 'ltr', hreflang: ['uk'], name: 'Українська', storefront: 'ua', storeLang: 'uk', badge: 'uk-ua', ogLocale: 'uk_UA', script: 'cyrillic', currency: { code: 'UAH', scale: 40 }, measures: METRIC, appLanguage: 'en' },
  { code: 'vi', prefix: 'vi', htmlLang: 'vi', dir: 'ltr', hreflang: ['vi'], name: 'Tiếng Việt', storefront: 'vn', badge: 'vi-vn', ogLocale: 'vi_VN', script: 'latin', currency: { code: 'VND', scale: 25000 }, measures: METRIC, inter: ['latin-ext', 'vietnamese'], appLanguage: 'en' },
  { code: 'zh-Hans', prefix: 'zh-hans', htmlLang: 'zh-Hans', dir: 'ltr', hreflang: ['zh-Hans'], name: '简体中文', storefront: 'cn', badge: 'zh-cn', ogLocale: 'zh_CN', script: 'cjk', currency: { code: 'CNY', scale: 5 }, measures: METRIC },
  { code: 'zh-Hant', prefix: 'zh-hant', htmlLang: 'zh-Hant', dir: 'ltr', hreflang: ['zh-Hant'], name: '繁體中文', storefront: 'tw', badge: 'zh-tw', ogLocale: 'zh_TW', script: 'cjk', currency: { code: 'TWD', scale: 30 }, measures: METRIC },
];

export const localeInfo = (code: Locale): LocaleInfo => {
  const info = LOCALES.find((l) => l.code === code);
  if (!info) throw new Error(`Unknown locale ${code}`);
  return info;
};

/** The locale for Intl number and date formatting. */
export const intlLocale = (code: Locale): string => {
  const info = localeInfo(code);
  return info.intl ?? info.htmlLang;
};

/** The locale the app's own words are in (the drawn Add Tracker card's currency name): its own, or the language the app falls back to. */
export const appLocale = (code: Locale): string => localeInfo(code).appLanguage ?? intlLocale(code);

/** An arrow pointing forward in the locale's reading direction, for "Read more →" links. */
export const forwardArrow = (code: Locale): string => (localeInfo(code).dir === 'rtl' ? '←' : '→');

export const APP_STORE_ID = '1548213909';

/** App Store product page for a locale's storefront. No campaign tokens, by decision. */
export const appStoreUrl = (code: Locale): string => {
  const { storefront, storeLang } = localeInfo(code);
  const url = `https://apps.apple.com/${storefront}/app/progress-goal-habit-tracker/id${APP_STORE_ID}`;
  return storeLang ? `${url}?l=${storeLang}` : url;
};
