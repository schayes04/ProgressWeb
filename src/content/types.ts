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

export interface HomeContent {
  meta: Meta;
  heroBefore: string;
  heroAccent: string;
  heroAfter: string;
  intro: string;
  /** Short facts under the hero buttons. */
  facts: string[];
  newKicker: string;
  newTitle: string;
  newBody: string;
  newPoints: Point[];
  newLink: string;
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
  sections: { title: string; body: string; points: string[]; screen: ScreenKey; isNew?: boolean }[];
  moreTitle: string;
  more: Point[];
}

export interface WhatsNewContent {
  meta: Meta;
  h1: string;
  intro: string;
  /** Line under the heading, e.g. "Version 9.0 for iPhone, iPad and Mac". */
  versionLine: string;
  items: { title: string; body: string; points: string[]; screen: ScreenKey }[];
  languagesTitle: string;
  languagesBody: string;
  alsoTitle: string;
  also: string[];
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
  whatsNew: WhatsNewContent;
  support: SupportContent;
  press: PressContent;
  demo: DemoContent;
  /** Alt text for each screenshot. */
  screenAlt: Record<ScreenKey, string>;
  /** Labels used on templates. */
  labels: {
    newInVersion: string;
    readMore: string;
    lastUpdated: string;
    version: string;
  };
}
