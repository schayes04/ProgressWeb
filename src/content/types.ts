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

/** The free calculators, one for each resolution template except habits. */
export type CalculatorKey = Exclude<TemplateKey, 'habits'>;

/** A count with its word, by Intl.PluralRules category ({n} is the number). `other` is required; add the categories the language uses. */
export interface Plural { other: string; zero?: string; one?: string; two?: string; few?: string; many?: string }

/** What every calculator page has. Copy can carry the resolution tokens ({money:5000}, {distance:1000}, …). */
interface CalculatorBase {
  meta: Meta;
  /** "Savings goal calculator": breadcrumbs, cards and the footer. */
  name: string;
  /** One line under the name on the calculator cards. */
  card: string;
  h1: string;
  intro: string;
  /** Link text on the matching resolution template page. */
  templateCta: string;
  /** Beside the Add Tracker card filled in with the results. */
  trackBody: string;
  howTitle: string;
  /** Paragraphs; may hold [text](url) links. */
  how: string[];
  faq: Faq[];
}

/**
 * Result strings take {placeholders} that the page script fills in with
 * formatted numbers, amounts and dates.
 */
export interface SavingsCalculator extends CalculatorBase {
  fields: { goal: string; saved: string; rate: string; rateHint: string };
  out: {
    /** Over the big number: the monthly amount. */
    label: string;
    /** {month}, {start}, {goal}, {due} */
    sentence: string;
    interest: string;
    /** {goal} */
    done: string;
  };
}

export interface DebtCalculator extends CalculatorBase {
  fields: {
    debts: string; name: string; balance: string; rate: string; minimum: string;
    /** Names for the three sample debts. */
    samples: [string, string, string];
    /** Name for a debt added with the button: {n} */
    newName: string;
    add: string;
    /** Accessible label for a row's remove button: {name} */
    remove: string;
    extra: string;
    extraHint: string;
  };
  out: {
    /** {amount}: everything paid each month */
    budget: string;
    snowball: string;
    snowballHint: string;
    avalanche: string;
    avalancheHint: string;
    debtFree: string;
    time: string;
    interest: string;
    first: string;
    order: string;
    /** {amount} */
    saves: string;
    /** {time} */
    sooner: string;
    same: string;
    /** The payments don't cover the interest. */
    never: string;
    /** More than 50 years. */
    tooLong: string;
    /** A debt row is incomplete. */
    incomplete: string;
  };
}

export interface ReadingCalculator extends CalculatorBase {
  fields: { books: string; pages: string; read: string; speed: string; speedHint: string };
  out: {
    label: string;
    /** {pages}, {books}, {due} */
    sentence: string;
    minutes: string;
    month: string;
    everyBook: string;
    /** {books} */
    done: string;
  };
}

export interface RunningCalculator extends CalculatorBase {
  fields: { goal: string; done: string; runs: string; now: string; nowHint: string };
  out: {
    label: string;
    /** {week}, {goal}, {due} */
    sentence: string;
    perRun: string;
    /** {now}, {target}, {date} */
    ramp: string;
    /** {now}, {due} */
    rampTooShort: string;
    /** {now} */
    already: string;
    /** {goal} */
    done: string;
  };
  /** Tracker names by unit, as in the app's screenshot demo. */
  tracker: { mile: string; kilometer: string };
}

export interface WaterCalculator extends CalculatorBase {
  fields: { weight: string; exercise: string; exerciseHint: string; hot: string; glass: string };
  out: {
    label: string;
    /** {total}, {glasses}, {size} */
    sentence: string;
    base: string;
    exercise: string;
    hot: string;
    glasses: string;
    note: string;
  };
}

export interface WeightCalculator extends CalculatorBase {
  fields: { current: string; goal: string; pace: string; perWeek: string };
  out: {
    label: string;
    /** {pace}, {goal}, {date} */
    sentence: string;
    lose: string;
    gain: string;
    note: string;
    same: string;
  };
}

export interface CalculatorsContent {
  /** The landing page listing every calculator. */
  hub: {
    meta: Meta;
    /** Breadcrumb name: "Calculators". */
    name: string;
    h1: string;
    intro: string;
    resolutionsTitle: string;
    resolutionsBody: string;
    resolutionsLink: string;
    ctaTitle: string;
    ctaBody: string;
  };
  /** The calculators section on the New Year's resolution hub. */
  fromResolutions: { title: string; body: string };
  savings: SavingsCalculator;
  debt: DebtCalculator;
  reading: ReadingCalculator;
  running: RunningCalculator;
  water: WaterCalculator;
  weight: WeightCalculator;
  /** Shared by every calculator page. */
  labels: {
    kicker: string;
    start: string;
    due: string;
    unit: string;
    optional: string;
    resultTitle: string;
    trackTitle: string;
    /** {name}: the template's name */
    templateLink: string;
    moreTitle: string;
    faqTitle: string;
    noscript: string;
    per: { month: string; week: string; day: string };
    timeLeft: string;
    /** Shown when a goal date is on or before the start date. */
    dateOrder: string;
    /** Shown when a required number is missing or zero. */
    number: string;
    counts: { pages: Plural; books: Plural; glasses: Plural };
  };
}

export interface SiteContent {
  home: HomeContent;
  features: FeaturesContent;
  support: SupportContent;
  resolutions: ResolutionsContent;
  calculators: CalculatorsContent;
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
