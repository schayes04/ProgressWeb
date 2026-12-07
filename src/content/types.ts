// The shape of each locale's copy. Every field is required, so a locale that
// misses a string fails the build instead of showing English.

/** Title tag and meta description; both are written per locale, not translated word for word. */
export interface Meta {
  title: string;
  description: string;
  /** Draft pages build for preview but are noindex and left out of sitemaps and hreflang. */
  draft?: boolean;
}

export interface Faq { q: string; a: string }
export interface Point { title: string; body: string }

/**
 * App screens the site shows. The first six match the app's screenshot demo
 * (`-CaptureScreen` in ScreenshotDemo.swift); widgets comes from the same
 * capture run. A screen without a capture falls back to a drawn tracker.
 */
export type ScreenKey = 'list' | 'forecast' | 'due-date' | 'debt' | 'quick-actions' | 'widgets' | 'habits';

/**
 * Words for the sample trackers drawn on the page. Names match the app's
 * screenshot demo, so the site and the App Store screenshots tell one story.
 * Numbers, money, distances and dates are formatted for the locale at build time.
 */
export interface DemoContent {
  savings: string;
  debt: string;
  books: string;
  distance: string;
  water: string;
  weight: string;
  practice: string;
  /** Values with a count word, as the app prints them (unit…Progress, plural for the target): "14 / 24 books". */
  booksProgress: string;
  glassesProgress: string;
  minutesProgress: string;
  /** "{amount}/day" */
  perDay: string;
  /** App string historyTrendsOnTrack. */
  onTrack: string;
  /** The savings forecast is 14 days early. */
  daysAhead: string;
  /** "Due {date}" (historyTrendsDueDate). */
  due: string;
  /** "{pace} to finish by {date}." (addTrackerPaceByDueDate). */
  paceByDue: string;
  /** "At your pace of {pace} you’ll finish {date}." (historyTrendsFinishDateAtPace). */
  finishAtPace: string;
  /** Label for the chart on the forecast card. */
  recentPace: string;
  /** The tracker page's chart ranges: Day, Week, Month, Year, All-Time (historyScope…). */
  scopes: [string, string, string, string, string];
  /** Accessible summary of the drawn tracker list. */
  listLabel: string;
}

export type HeroChip = 'savings' | 'debt' | 'reading' | 'running' | 'water' | 'weight' | 'habits';

export interface HomeContent {
  meta: Meta;
  heroBefore: string;
  heroAccent: string;
  heroAfter: string;
  intro: string;
  /** Chips under the download badge naming things people track, each drawn with its own icon. */
  heroChips: Record<HeroChip, string>;
  /** The goal forecasts and due dates section. */
  forecastKicker: string;
  forecastTitle: string;
  forecastBody: string;
  forecastPoints: Point[];
  trackTitle: string;
  trackIntro: string;
  /** Things people track, each with an example goal. */
  trackItems: Point[];
  widgetsKicker: string;
  widgetsTitle: string;
  widgetsBody: string;
  widgetsPoints: string[];
  moreTitle: string;
  more: Point[];
  faqTitle: string;
  faq: Faq[];
  ctaTitle: string;
  ctaBody: string;
}

export interface FeaturesContent {
  meta: Meta;
  h1: string;
  intro: string;
  sections: { title: string; body: string; points: string[]; screen: ScreenKey }[];
  moreTitle: string;
  more: Point[];
}

export interface HelpSection { id: string; title: string; faq: Faq[] }

export interface SupportContent {
  meta: Meta;
  h1: string;
  intro: string;
  /** Label before the jump links. */
  jumpTo: string;
  sections: HelpSection[];
  contactTitle: string;
  /** Contains the support email address, which becomes a link. */
  contactBody: string;
}

export interface PressContent {
  meta: Meta;
  h1: string;
  intro: string;
  facts: { label: string; value: string }[];
  aboutTitle: string;
  about: string[];
  kitTitle: string;
  kitBody: string;
  kitLink: string;
  contactTitle: string;
  contactBody: string;
}

export interface LegalDoc { id: string; title: string; updated: string; sections: { title: string; body: string[] }[] }
/** Privacy policy and terms of use on one page, like shayesapps.com/policies. */
export interface PoliciesContent { meta: Meta; h1: string; docs: LegalDoc[] }

export interface SiteContent {
  home: HomeContent;
  features: FeaturesContent;
  support: SupportContent;
  press: PressContent;
  demo: DemoContent;
  /** Alt text for each screenshot. */
  screenAlt: Record<ScreenKey, string>;
  /** Labels used on templates. */
  labels: {
    readMore: string;
    lastUpdated: string;
    version: string;
  };
}
