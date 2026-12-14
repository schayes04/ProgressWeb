// The sample trackers drawn on the site, from the app's screenshot demo
// (ScreenshotDemo.swift in the app repo): the same names, targets and history,
// so a drawn tracker tells the same story as the App Store screenshots.
// Money is scaled to the locale's currency as the app's onboarding does, and
// every number, unit and date is formatted for the locale at build time.

import { localeInfo, intlLocale, type Locale } from '../i18n/locales';
import type { DemoContent } from '../content/types';

/** The app's standard tracker palettes (ColorPair.standardPalettes). `dark` = black text on the bar. */
export const PALETTES = [
  { primary: '#0665B3', secondary: '#AEC5E4', dark: false },
  { primary: '#02ADAC', secondary: '#BBE3E8', dark: true },
  { primary: '#04A45D', secondary: '#C0DED0', dark: false },
  { primary: '#73BD46', secondary: '#E1EDD7', dark: true },
  { primary: '#FFF105', secondary: '#FFFACA', dark: true },
  { primary: '#F9A41B', secondary: '#FFE3CB', dark: true },
  { primary: '#EE1D24', secondary: '#FAD3D0', dark: false },
  { primary: '#A3208F', secondary: '#E0CCE4', dark: false },
  { primary: '#592F93', secondary: '#B8ADD5', dark: false },
  { primary: '#204199', secondary: '#8B92C6', dark: false },
] as const;

export type Palette = (typeof PALETTES)[number];

export interface SampleTracker { name: string; values: string; percent: string; fill: number; palette: Palette }

const fill = (s: string, values: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? `{${k}}`);

/** Day offsets and running totals, in dollars, as seeded by the demo. */
const SAVINGS_HISTORY: [number, number][] = [[-150, 400], [-136, 750], [-122, 1050], [-108, 1400], [-101, 1050], [-94, 1300], [-80, 1650], [-66, 2900], [-59, 3050], [-45, 3400], [-38, 3900], [-31, 4300], [-24, 4650], [-17, 5150], [-10, 5700], [-3, 6240]];
const DEBT_PAYMENTS: [number, number][] = [[-119, 150], [-112, 125], [-105, 125], [-98, 100], [-84, 75], [-70, 75], [-63, 75], [-56, 600], [-49, 250], [-42, 250], [-28, 175], [-21, 150], [-14, 350], [-7, 350], [0, 300]];
const DEBT_HISTORY: [number, number][] = DEBT_PAYMENTS.reduce<[number, number][]>((list, [day, amount]) => [...list, [day, (list.at(-1)?.[1] ?? 0) + amount]], []);

/** The savings goal: $6,240 of $10,000, due in 106 days, at a pace that finishes 14 days early. */
const SAVINGS = { start: -150, value: 6240, target: 10000, dueIn: 106, needPerDay: 36, pacePerDay: 41, finishIn: 92 };
/** The credit card: $3,150 of $4,800 paid, due in 75 days. */
const DEBT = { start: -120, value: 3150, target: 4800, dueIn: 75, needPerDay: 22 };

export const sampleFor = (locale: Locale, demo: DemoContent, now = new Date()) => {
  const info = localeInfo(locale);
  const lang = intlLocale(locale);
  const { code: currency, scale } = info.currency;
  const money = (dollars: number) => new Intl.NumberFormat(lang, { style: 'currency', currency, maximumFractionDigits: 0 }).format(dollars * scale);
  const number = (n: number, digits = 0) => new Intl.NumberFormat(lang, { maximumFractionDigits: digits }).format(n);
  const unit = (n: number, u: string) => new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 1 }).format(n);
  const percent = (ratio: number) => new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 2 }).format(ratio);
  const date = (daysFromNow: number) => new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric' }).format(new Date(now.getTime() + daysFromNow * 86_400_000));
  const progress = (value: string, target: string) => `${value} / ${target}`;

  const miles = info.measures.distance === 'mile';
  const pounds = info.measures.weight === 'pound';
  const distanceScale = miles ? 1 : 1.6;
  const distanceUnit = miles ? 'mile' : 'kilometer';
  const weightStart = pounds ? 185 : 84;
  const weightNow = pounds ? 176 : 80;
  const weightTarget = pounds ? 170 : 77;
  const weightUnit = pounds ? 'pound' : 'kilogram';

  const tracker = (name: string, values: string, ratio: number, palette: number): SampleTracker =>
    ({ name, values, percent: percent(ratio), fill: Math.min(ratio, 1), palette: PALETTES[palette] });

  const list: SampleTracker[] = [
    tracker(demo.savings, progress(money(SAVINGS.value), money(SAVINGS.target)), SAVINGS.value / SAVINGS.target, 2),
    tracker(demo.debt, progress(money(DEBT.value), money(DEBT.target)), DEBT.value / DEBT.target, 1),
    tracker(demo.books, fill(demo.booksProgress, { value: number(14), target: number(24) }), 14 / 24, 8),
    tracker(demo.distance, progress(unit(258 * distanceScale, distanceUnit), unit(500 * distanceScale, distanceUnit)), 258 / 500, 5),
    tracker(demo.water, fill(demo.glassesProgress, { value: number(3), target: number(8) }), 3 / 8, 0),
    tracker(demo.weight, progress(unit(weightNow, weightUnit), unit(weightTarget, weightUnit)), (weightStart - weightNow) / (weightStart - weightTarget), 6),
    tracker(demo.practice, fill(demo.minutesProgress, { value: number(95), target: number(150) }), 95 / 150, 7),
  ];

  const savings = {
    tracker: list[0],
    due: fill(demo.due, { date: date(SAVINGS.dueIn) }),
    status: `${demo.onTrack} · ${demo.daysAhead}`,
    needed: fill(demo.paceByDue, { pace: fill(demo.perDay, { amount: money(SAVINGS.needPerDay) }), date: date(SAVINGS.dueIn) }),
    finish: fill(demo.finishAtPace, { pace: fill(demo.perDay, { amount: money(SAVINGS.pacePerDay) }), date: date(SAVINGS.finishIn) }),
    chart: chart(SAVINGS_HISTORY, SAVINGS.start, SAVINGS.dueIn, SAVINGS.target, { to: SAVINGS.finishIn }),
  };

  const debt = {
    tracker: list[1],
    due: fill(demo.due, { date: date(DEBT.dueIn) }),
    pace: fill(demo.perDay, { amount: money(DEBT.needPerDay) }),
    needed: fill(demo.paceByDue, { pace: fill(demo.perDay, { amount: money(DEBT.needPerDay) }), date: date(DEBT.dueIn) }),
    chart: chart(DEBT_HISTORY, DEBT.start, 0, DEBT.target),
  };

  return { list, savings, debt };
};

export interface Chart { width: number; height: number; line: string; area: string; projection?: string; target?: number; dueX?: number }

/** An SVG line chart of running totals, with an optional dashed projection to the target. */
function chart(points: [number, number][], start: number, end: number, top: number, projection?: { to: number }): Chart {
  const width = 320;
  const height = 120;
  const last = projection ? Math.max(end, projection.to) : end;
  const x = (day: number) => ((day - start) / (last - start)) * width;
  const y = (value: number) => height - (value / top) * (height - 8);
  // Straight between entries, as the app draws these trackers
  const coords = [[start, 0], ...points, [0, points.at(-1)![1]]].map(([d, v]) => `${x(d).toFixed(1)},${y(v).toFixed(1)}`);
  const line = `M${coords.join(' L')}`;
  const area = `${line} L${x(0).toFixed(1)},${height} L0,${height} Z`;
  const result: Chart = { width, height, line, area };
  if (projection) {
    result.projection = `M${x(0).toFixed(1)},${y(points.at(-1)![1]).toFixed(1)} L${x(projection.to).toFixed(1)},${y(top).toFixed(1)}`;
    result.target = y(top);
    result.dueX = x(end);
  }
  return result;
}
