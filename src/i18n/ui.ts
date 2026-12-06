// Interface strings shared by every page (navigation, buttons, footer).
// Page copy lives in src/content/. Product terms follow the app's
// Localizable.xcstrings and docs/TRANSLATION_GLOSSARY.md in the app repo.

import type { Locale } from './locales';

export interface UiStrings {
  /** The app's name in this language, as shown under its icon (CFBundleDisplayName). */
  appName: string;
  skipToContent: string;
  /** Labels for the main pages. `support` is the Help Center, named as in the app's More tab. */
  nav: { features: string; whatsNew: string; support: string; press: string };
  download: string;
  downloadShort: string;
  platforms: string;
  language: string;
  footer: { explore: string; policies: string; social: string; madeBy: string };
  notFound: { title: string; body: string; home: string };
  breadcrumbHome: string;
  /** Shown on /open/ while the app launches. */
  opening: string;
}

const en: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Skip to content',
  nav: { features: 'Features', whatsNew: 'What’s New', support: 'Help Center', press: 'Press' },
  download: 'Download on the App Store',
  downloadShort: 'Download',
  platforms: 'For iPhone, iPad and Mac',
  language: 'Language',
  footer: { explore: 'Progress', policies: 'Privacy & terms', social: 'Follow us', madeBy: 'Made by Shayes Apps' },
  notFound: { title: 'Page not found', body: 'The page you were looking for has moved or never existed.', home: 'Go to the home page' },
  breadcrumbHome: 'Home',
  opening: 'Opening Progress…',
};

const enCommonwealth: UiStrings = { ...en, nav: { ...en.nav, support: 'Help Centre' } };

// Locales without their own strings yet show English, like their pages, which
// stay noindex until translated (see src/content/index.ts).
export const UI: Record<Locale, UiStrings> = {
  'en-US': en,
  'en-GB': enCommonwealth,
  'en-AU': enCommonwealth,
  'en-CA': enCommonwealth,
  de: en,
  es: en,
  'es-MX': en,
  fr: en,
  'fr-CA': en,
  ja: en,
  ko: en,
  'pt-BR': en,
  ru: en,
  'zh-Hans': en,
  'zh-Hant': en,
};
