import { LOCALES, DEFAULT_LOCALE, localeInfo, appStoreUrl, type Locale } from '../i18n/locales';
import { pathFor, type PageKey } from '../i18n/routes';
import type { CalculatorKey } from '../content/types';
import { isPublished } from '../content';
import { UI } from '../i18n/ui';

export const SITE = 'https://progresstracker-app.com';

export const absolute = (path: string): string => new URL(path, SITE).href;

export interface Alternate { hreflang: string; href: string }

/**
 * hreflang alternates for a page: every locale where the page is published,
 * under each of that locale's codes, plus x-default (en-US).
 * Returns [] when the page itself isn't published, so drafts and pending
 * translations never join a cluster.
 */
export const alternatesFor = (key: PageKey, locale: Locale): Alternate[] => {
  if (!isPublished(locale, key)) return [];
  const list: Alternate[] = [];
  for (const l of LOCALES) {
    if (!isPublished(l.code, key)) continue;
    const href = absolute(pathFor(key, l.code));
    for (const code of l.hreflang) list.push({ hreflang: code, href });
  }
  if (isPublished(DEFAULT_LOCALE, key)) list.push({ hreflang: 'x-default', href: absolute(pathFor(key, DEFAULT_LOCALE)) });
  return list;
};

const PUBLISHER = { '@type': 'Organization', name: 'Shayes Apps', url: 'https://shayesapps.com/' };

/** JSON-LD for the app itself. No aggregateRating: the rating the home page shows is the App Store's, and Google's review snippet rules exclude ratings gathered on another site. */
export const appJsonLd = (locale: Locale, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: UI[locale].appName,
  ...(UI[locale].appName !== 'Progress' && { alternateName: 'Progress' }),
  operatingSystem: 'iOS, iPadOS, macOS',
  applicationCategory: 'ProductivityApplication',
  description,
  inLanguage: localeInfo(locale).htmlLang,
  url: absolute(pathFor('home', locale)),
  installUrl: appStoreUrl(locale),
  image: absolute('/icon-512.png'),
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: PUBLISHER,
});

export const organizationJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Shayes Apps',
  legalName: 'Shayes Apps LLC',
  url: 'https://shayesapps.com/',
  logo: absolute('/icon-512.png'),
  email: 'support@shayesapps.com',
  sameAs: ['https://www.facebook.com/shayesapps', 'https://www.instagram.com/shayesapps/', 'https://indieapps.space/@shayesapps'],
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absolute(item.path) })),
});

/** JSON-LD for a guide. Published with the resolution push (Dec 2026); bump dateModified when the copy changes. */
export const articleJsonLd = (locale: Locale, key: PageKey, headline: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  inLanguage: localeInfo(locale).htmlLang,
  url: absolute(pathFor(key, locale)),
  mainEntityOfPage: absolute(pathFor(key, locale)),
  image: absolute(`/og/${locale}.png`),
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  author: PUBLISHER,
  publisher: { ...PUBLISHER, logo: { '@type': 'ImageObject', url: absolute('/icon-512.png') } },
});

/** JSON-LD for a calculator: a web app that runs in the browser. */
export const calculatorJsonLd = (locale: Locale, key: PageKey, name: string, description: string, calculator: CalculatorKey) => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name,
  description,
  url: absolute(pathFor(key, locale)),
  inLanguage: localeInfo(locale).htmlLang,
  applicationCategory: calculator === 'savings' || calculator === 'debt' ? 'FinanceApplication' : calculator === 'reading' ? 'UtilitiesApplication' : 'HealthApplication',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript',
  publisher: PUBLISHER,
});
