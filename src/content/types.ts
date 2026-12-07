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

export interface LegalDoc { id: string; title: string; updated: string; sections: { title: string; body: string[] }[] }
/** Privacy policy and terms of use on one page, like shayesapps.com/policies. */
export interface PoliciesContent { meta: Meta; h1: string; docs: LegalDoc[] }

/** The resolution templates, one per thing people track (the home hero's chips). */
export type TemplateKey = 'savings' | 'debt' | 'reading' | 'running' | 'water' | 'weight' | 'habits';

/**
 * The app's own words for the Add Tracker screen, copied from Localizable.xcstrings
 * in the app repo (es-MX uses es-419), so a template reads like the screen it describes.
 */
export interface AppTerms {
  /** addTrackerTitle */
  addTracker: string;
  /** addTrackerName, unitTitle, addTrackerInitialValue, addTrackerTargetValue */
  name: string;
  unit: string;
  initialValue: string;
  targetValue: string;
  /** addTrackerDueDate (the Timeframe row once a due date is picked) and addTrackerStartDate */
  dueDate: string;
  start: string;
  /** resetTitle (the Timeframe row once a reset is picked), resetDaily, resetWeekly */
  resets: string;
  daily: string;
  weekly: string;
  /** addTrackerQuickActions, and quickActionAdd with {amount} for %@ */
  quickActions: string;
  addAmount: string;
  /** unitBooks, unitGlasses, unitWorkouts, unitMiles, unitKilometers, unitPounds, unitKilograms */
  units: { books: string; glasses: string; workouts: string; mile: string; kilometer: string; pound: string; kilogram: string };
  /** Tracker names from onboarding: onboardingTrackerSavings, …DebtPaidOff, …BooksRead, …Water, …Workouts */
  trackers: { savings: string; debt: string; books: string; water: string; workouts: string };
}

/**
 * Copy can carry tokens that are filled in for the locale at build time
 * (src/lib/resolutions.ts): {year} for the resolution year, {money:5000} in the
 * locale's currency (scaled like the app's onboarding), {distance:1000} in miles
 * or kilometres, {weight:15|7} as pounds or kilograms, {n:2920} as a number and
 * {date:12-31} as a month and day.
 */
export interface ResolutionTemplate {
  meta: Meta;
  /** Short name for breadcrumbs and links: "Save money". */
  name: string;
  /** One line under the name on the template cards. */
  card: string;
  h1: string;
  intro: string;
  /** How the tracker in the setup card is set up, and why. */
  setup: string;
  /** What the goal takes, as three label and value pairs. */
  pace: { label: string; value: string }[];
  paceNote: string;
  tips: Point[];
  /** Another way to set up the same resolution. */
  variant: Point;
}

export interface ResolutionsContent {
  /** The landing page: the resolution tracker. */
  hub: {
    meta: Meta;
    /** Breadcrumb and link name: "New Year’s resolutions". */
    name: string;
    h1: string;
    intro: string;
    whyTitle: string;
    whyBody: string;
    benefits: Point[];
    templatesTitle: string;
    templatesIntro: string;
    stepsTitle: string;
    steps: Point[];
    guideKicker: string;
    guideTitle: string;
    guideBody: string;
    guideLink: string;
    faqTitle: string;
    faq: Faq[];
    ctaTitle: string;
    ctaBody: string;
  };
  /** The guide to keeping resolutions. Paragraphs may hold [text](url) links. */
  guide: {
    meta: Meta;
    name: string;
    h1: string;
    intro: string;
    sections: { title: string; body: string[] }[];
    templatesTitle: string;
  };
  templates: Record<TemplateKey, ResolutionTemplate>;
  /** Headings shared by the template pages. */
  labels: {
    kicker: string;
    setupTitle: string;
    paceTitle: string;
    tipsTitle: string;
    moreTitle: string;
    /** Link from a template page to the guide. */
    guideLink: string;
  };
  app: AppTerms;
}

export interface SiteContent {
  home: HomeContent;
  features: FeaturesContent;
  support: SupportContent;
  resolutions: ResolutionsContent;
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
