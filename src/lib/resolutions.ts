// The New Year's resolution templates: how each tracker is set up in the app,
// and the tokens their copy uses ({year}, {money:5000}, {distance:1000},
// {weight:15|7}, {volume:64|2000}, {n:2920}, {date:12-31}), filled in for each locale at build time.
// Money is scaled to the locale's currency the way the app's onboarding does it,
// and distances and weights follow the locale's units, as the sample trackers do.

import { localeInfo, intlLocale, appLocale, type Locale } from '../i18n/locales';
import type { AppTerms, DemoContent, ScreenKey, TemplateKey } from '../content/types';
import { tidyFor } from './format';

/**
 * The year the resolutions are for. From October on, pages talk about next
 * year; the site rebuilds on every push, so the year moves on by itself.
 */
export const resolutionYear = (now = new Date()): number => (now.getMonth() >= 9 ? now.getFullYear() + 1 : now.getFullYear());

/** A value in the tracker's unit; weights give pounds and kilograms. */
type Amount = number | { pound: number; kilogram: number };

interface TemplateSpec {
  unit: 'currency' | 'distance' | 'weight' | 'books' | 'glasses' | 'workouts';
  initial: Amount;
  target: Amount;
  /** A due date (month and day, in the resolution year, starting January 1) or a reset. */
  timeframe: { due: string } | { reset: 'daily' | 'weekly' };
  /** Amounts added by the tracker's quick actions. */
  quickActions: Amount[];
  /** The app's standard palette (src/lib/sample.ts), as in onboarding where the goal is one of its own. */
  palette: number;
  /** App screen shown beside the setup. */
  screen: ScreenKey;
}

export const TEMPLATES: Record<TemplateKey, TemplateSpec> = {
  savings: { unit: 'currency', initial: 0, target: 5000, timeframe: { due: '12-31' }, quickActions: [50, 100], palette: 2, screen: 'forecast' },
  debt: { unit: 'currency', initial: 0, target: 6000, timeframe: { due: '12-31' }, quickActions: [100, 500], palette: 1, screen: 'debt' },
  reading: { unit: 'books', initial: 0, target: 24, timeframe: { due: '12-31' }, quickActions: [1], palette: 8, screen: 'due-date' },
  running: { unit: 'distance', initial: 0, target: 1000, timeframe: { due: '12-31' }, quickActions: [3, 5], palette: 5, screen: 'list' },
  water: { unit: 'glasses', initial: 0, target: 8, timeframe: { reset: 'daily' }, quickActions: [1, 2], palette: 0, screen: 'habits' },
  weight: { unit: 'weight', initial: { pound: 185, kilogram: 84 }, target: { pound: 170, kilogram: 77 }, timeframe: { due: '06-30' }, quickActions: [], palette: 6, screen: 'list' },
  habits: { unit: 'workouts', initial: 0, target: 3, timeframe: { reset: 'weekly' }, quickActions: [1], palette: 7, screen: 'quick-actions' },
};

/** Formats numbers, money, units and dates for a locale, and fills a string's tokens. */
export const formatterFor = (locale: Locale, now = new Date()) => {
  const info = localeInfo(locale);
  const lang = intlLocale(locale);
  const year = resolutionYear(now);
  const { code: currency, scale } = info.currency;
  const distanceUnit = info.measures.distance;
  const weightUnit = info.measures.weight;

  const number = (n: number) => new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(n);
  const money = (dollars: number) => new Intl.NumberFormat(lang, { style: 'currency', currency, maximumFractionDigits: 0 }).format(dollars * scale);
  const unit = (n: number, u: string, unitDisplay: 'short' | 'long') => new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay, maximumFractionDigits: 1 }).format(n);
  const tidy = tidyFor(lang);
  const distance = (n: number, display: 'short' | 'long' = 'long') => tidy(unit(n, distanceUnit, display));
  const weightOf = (a: Amount) => (typeof a === 'number' ? a : a[weightUnit]);
  const weight = (a: Amount) => tidy(unit(weightOf(a), weightUnit, 'short'));
  // Volumes follow the weight unit: fluid ounces where weight is in pounds (the
  // US), litres (or millilitres under one litre) everywhere else.
  const volume = (ounces: number, ml: number) => (weightUnit === 'pound'
    ? tidy(unit(ounces, 'fluid-ounce', 'short'))
    : ml >= 1000 ? tidy(unit(ml / 1000, 'liter', 'short')) : tidy(unit(ml, 'milliliter', 'short')));
  const dateIn = (monthDay: string) => {
    const [m, d] = monthDay.split('-').map(Number);
    return new Date(Date.UTC(year, m - 1, d, 12));
  };
  const monthDay = (md: string) => tidy(new Intl.DateTimeFormat(lang, { month: 'long', day: 'numeric', timeZone: 'UTC' }).format(dateIn(md)));
  const fullDate = (md: string) => tidy(new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(dateIn(md)));

  const fill = (text: string): string => text.replace(/\{(\w+)(?::([^}]+))?\}/g, (token, name: string, arg?: string) => {
    switch (name) {
      case 'year': return String(year);
      case 'money': return money(Number(arg));
      case 'distance': return distance(Number(arg));
      case 'weight': {
        const [pound, kilogram] = (arg ?? '').split('|').map(Number);
        return weight({ pound, kilogram });
      }
      case 'volume': {
        const [ounces, ml] = (arg ?? '').split('|').map(Number);
        return volume(ounces, ml);
      }
      case 'n': return number(Number(arg));
      case 'date': return monthDay(arg ?? '');
      default: throw new Error(`Unknown token ${token} in "${text}"`);
    }
  });

  /** Fills every string in a block of copy. */
  const deep = <T>(value: T): T => {
    if (typeof value === 'string') return fill(value) as T;
    if (Array.isArray(value)) return value.map(deep) as T;
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deep(v)])) as T;
    return value;
  };

  /** A value as the app shows it in the tracker's unit. */
  const valueIn = (spec: TemplateSpec, a: Amount): string => {
    switch (spec.unit) {
      case 'currency': return money(a as number);
      case 'distance': return distance(a as number, 'short');
      case 'weight': return weight(a);
      default: return number(a as number);
    }
  };

  /** The rows of the drawn Add Tracker screen for a template, in the app's own words. */
  const setupRows = (key: TemplateKey, terms: AppTerms, demo: DemoContent): { label: string; value: string }[][] => {
    const spec = TEMPLATES[key];
    const unitName = {
      currency: new Intl.DisplayNames(appLocale(locale), { type: 'currency' }).of(currency) ?? currency,
      distance: terms.units[distanceUnit],
      weight: terms.units[weightUnit],
      books: terms.units.books,
      glasses: terms.units.glasses,
      workouts: terms.units.workouts,
    }[spec.unit];
    const tracker = {
      savings: terms.trackers.savings,
      debt: terms.trackers.debt,
      reading: terms.trackers.books,
      running: demo.distance,
      water: terms.trackers.water,
      weight: demo.weight,
      habits: terms.trackers.workouts,
    }[key];
    const timeframe = 'due' in spec.timeframe
      ? [{ label: terms.start, value: fullDate('01-01') }, { label: terms.dueDate, value: fullDate(spec.timeframe.due) }]
      : [{ label: terms.resets, value: terms[spec.timeframe.reset] }];
    const groups = [
      [{ label: terms.name, value: tracker }, { label: terms.unit, value: unitName }],
      [{ label: terms.initialValue, value: valueIn(spec, spec.initial) }, { label: terms.targetValue, value: valueIn(spec, spec.target) }],
      timeframe,
    ];
    if (spec.quickActions.length) {
      // On right-to-left pages the card stays left to right, so each amount is isolated to keep its own order.
      const isolate = (v: string) => (info.dir === 'rtl' ? `\u2068${v}\u2069` : v);
      groups.push([{ label: terms.quickActions, value: spec.quickActions.map((a) => terms.addAmount.replace('{amount}', isolate(valueIn(spec, a)))).join(' · ') }]);
    }
    return groups;
  };

  return { year, fill, deep, setupRows };
};
