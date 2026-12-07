// The math behind the free calculators. No DOM and no formatting, so the page
// script and quick checks in Node share it. Amounts are in the page's currency,
// distances and weights in whatever unit the visitor picked.

import { resolutionYear } from './resolutions';

export const DAY_MS = 86_400_000;
/** Average days in a month and a year. */
export const MONTH_DAYS = 365.25 / 12;
export const YEAR_DAYS = 365.25;

/** A yyyy-mm-dd date at noon UTC, so adding days never trips over daylight saving. */
export const parseDate = (value: string): Date | undefined => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return undefined;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
  return Number.isNaN(d.getTime()) ? undefined : d;
};
export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);
export const addDays = (d: Date, days: number): Date => new Date(d.getTime() + days * DAY_MS);
/** Today in the visitor's time zone, at noon UTC. */
export const today = (now = new Date()): Date => new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12));
/** Days from start to due, counting both. */
export const daysBetween = (start: Date, due: Date): number => Math.round((due.getTime() - start.getTime()) / DAY_MS) + 1;

/**
 * Default dates for the yearly goals (savings, reading, running), in line with
 * the resolution pages: from October on, the plan runs from next January 1;
 * otherwise from today. Either way it ends on December 31 of that year.
 */
export const yearlyDates = (now = new Date()): { start: Date; due: Date } => {
  const year = resolutionYear(now);
  const jan1 = new Date(Date.UTC(year, 0, 1, 12));
  const day = today(now);
  return { start: jan1 > day ? jan1 : day, due: new Date(Date.UTC(year, 11, 31, 12)) };
};

/** A duration in whole days, split into the units it reads best in. */
export type Duration = { days: number } | { weeks: number } | { years: number; months: number };
export const durationOf = (days: number): Duration => {
  if (days < 14) return { days: Math.max(1, Math.round(days)) };
  if (days < 183) return { weeks: Math.round(days / 7) };
  const total = Math.round(days / MONTH_DAYS);
  return { years: Math.floor(total / 12), months: total % 12 };
};

// Savings ---------------------------------------------------------------------

export interface SavingsInput { goal: number; saved: number; days: number; /** Yearly rate (APY), in percent. */ rate: number }
export interface SavingsPlan { done: boolean; month: number; week: number; day: number; interest: number }

/**
 * How much to save to reach the goal in the days given. With a rate, interest
 * is paid monthly and stays in the account (an annuity with the yearly rate
 * converted to a monthly one).
 */
export const savingsPlan = ({ goal, saved, days, rate }: SavingsInput): SavingsPlan => {
  const remaining = goal - saved;
  if (remaining <= 0) return { done: true, month: 0, week: 0, day: 0, interest: 0 };
  const months = days / MONTH_DAYS;
  let month = remaining / months;
  let interest = 0;
  if (rate > 0) {
    const i = Math.pow(1 + rate / 100, 1 / 12) - 1;
    const growth = Math.pow(1 + i, months);
    month = Math.max(0, ((goal - saved * growth) * i) / (growth - 1));
    interest = Math.max(0, remaining - month * months);
  }
  const day = month / MONTH_DAYS;
  return { done: false, month, week: day * 7, day, interest };
};

// Debt ------------------------------------------------------------------------

export interface Debt { name: string; balance: number; /** APR, in percent. */ rate: number; minimum: number }
export type Method = 'snowball' | 'avalanche';
export interface Payoff {
  ok: true;
  months: number;
  interest: number;
  /** Debts in the order they're paid off, with the month each is gone (1 = the first payment). */
  order: { name: string; month: number }[];
}
export type PayoffResult = Payoff | { ok: false; reason: 'never' | 'tooLong' };

const MAX_MONTHS = 600;

/**
 * Pays the debts month by month. Each month, interest is added, every debt gets
 * its minimum, and whatever is left of the budget (the minimums plus the extra
 * payment) goes to the target debt: the smallest starting balance first
 * (snowball) or the highest rate first (avalanche). A debt that's paid off
 * frees its minimum for the next, so the monthly total stays the same.
 */
export const payoff = (debts: Debt[], extra: number, method: Method): PayoffResult => {
  const list = debts.filter((d) => d.balance > 0).map((d, i) => ({ ...d, i, left: d.balance, month: 0 }));
  const budget = list.reduce((sum, d) => sum + d.minimum, 0) + extra;
  const firstInterest = list.reduce((sum, d) => sum + (d.balance * d.rate) / 1200, 0);
  if (budget <= firstInterest + 0.005) return { ok: false, reason: 'never' };
  const targets = [...list].sort(method === 'snowball'
    ? (a, b) => a.balance - b.balance || b.rate - a.rate || a.i - b.i
    : (a, b) => b.rate - a.rate || a.balance - b.balance || a.i - b.i);
  let interest = 0;
  let month = 0;
  while (list.some((d) => d.left > 0)) {
    month += 1;
    if (month > MAX_MONTHS) return { ok: false, reason: 'tooLong' };
    let money = budget;
    for (const d of list) {
      if (d.left <= 0) continue;
      const charge = (d.left * d.rate) / 1200;
      d.left += charge;
      interest += charge;
    }
    for (const d of list) {
      if (d.left <= 0) continue;
      const pay = Math.min(d.minimum, d.left, money);
      d.left -= pay;
      money -= pay;
    }
    for (const d of targets) {
      if (d.left <= 0 || money <= 0) continue;
      const pay = Math.min(d.left, money);
      d.left -= pay;
      money -= pay;
    }
    for (const d of list) {
      if (d.left < 0.005 && !d.month) { d.left = 0; d.month = month; }
    }
  }
  const order = [...list].sort((a, b) => a.month - b.month || a.i - b.i).map((d) => ({ name: d.name, month: d.month }));
  return { ok: true, months: month, interest, order };
};

// Reading ---------------------------------------------------------------------

export interface ReadingInput { books: number; pages: number; read: number; days: number; /** Pages an hour. */ speed: number }
export interface ReadingPlan { done: boolean; pagesPerDay: number; pagesPerWeek: number; minutesPerDay: number; booksPerMonth: number; daysPerBook: number }

export const readingPlan = ({ books, pages, read, days, speed }: ReadingInput): ReadingPlan => {
  const left = books - read;
  if (left <= 0) return { done: true, pagesPerDay: 0, pagesPerWeek: 0, minutesPerDay: 0, booksPerMonth: 0, daysPerBook: 0 };
  const pagesPerDay = Math.ceil((left * pages) / days);
  return {
    done: false,
    pagesPerDay,
    pagesPerWeek: pagesPerDay * 7,
    minutesPerDay: speed > 0 ? Math.max(1, Math.round((pagesPerDay / speed) * 60)) : 0,
    booksPerMonth: left / (days / MONTH_DAYS),
    daysPerBook: days / left,
  };
};

// Running ---------------------------------------------------------------------

export interface RunningInput { goal: number; done: number; days: number; runs: number; /** Weekly distance now; 0 for no build-up plan. */ now: number }
export interface RunningPlan {
  done: boolean;
  week: number;
  perRun: number;
  month: number;
  day: number;
  /**
   * The build-up from the current weekly distance, adding 10% a week: the
   * steady weekly distance it builds to (which makes up for the short weeks at
   * the start) and the week it gets there. `short` when 10% a week can't get
   * there in time; `already` when the current distance is enough.
   */
  ramp?: { kind: 'build'; target: number; weeks: number } | { kind: 'short' } | { kind: 'already' };
}

export const runningPlan = ({ goal, done, days, runs, now }: RunningInput): RunningPlan => {
  const left = goal - done;
  if (left <= 0) return { done: true, week: 0, perRun: 0, month: 0, day: 0 };
  const weeks = days / 7;
  const week = left / weeks;
  const plan: RunningPlan = { done: false, week, perRun: week / Math.max(1, runs), month: left / (days / MONTH_DAYS), day: left / days };
  if (now <= 0) return plan;
  if (now >= week) return { ...plan, ramp: { kind: 'already' } };
  const full = Math.floor(weeks);
  const part = weeks - full;
  // Distance covered when the build-up stops at `cap` a week.
  const covered = (cap: number) => {
    let sum = 0;
    for (let k = 1; k <= full; k += 1) sum += Math.min(now * 1.1 ** k, cap);
    return sum + part * Math.min(now * 1.1 ** (full + 1), cap);
  };
  if (covered(Infinity) < left) return { ...plan, ramp: { kind: 'short' } };
  let lo = week;
  let hi = now * 1.1 ** (full + 1);
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) / 2;
    if (covered(mid) < left) lo = mid; else hi = mid;
  }
  const target = hi;
  const reach = Math.max(1, Math.ceil(Math.log(target / now) / Math.log(1.1) - 1e-9));
  return { ...plan, ramp: { kind: 'build', target, weeks: reach } };
};

// Water -----------------------------------------------------------------------

/** Rule of thumb: 33 ml per kilogram (about half an ounce per pound), 350 ml (12 oz) per 30 minutes of exercise, 500 ml when it's hot. */
export const WATER = { perKg: 33, per30Minutes: 350, hot: 500 } as const;
export const ML_PER_OUNCE = 29.5735;
export const KG_PER_POUND = 0.45359237;
export const KM_PER_MILE = 1.609344;

export interface WaterInput { kg: number; minutes: number; hot: boolean; /** Glass size in ml. */ glass: number }
export interface WaterPlan { base: number; exercise: number; hot: number; total: number; glasses: number }

export const waterPlan = ({ kg, minutes, hot, glass }: WaterInput): WaterPlan => {
  const base = kg * WATER.perKg;
  const exercise = (Math.max(0, minutes) / 30) * WATER.per30Minutes;
  const heat = hot ? WATER.hot : 0;
  const total = base + exercise + heat;
  return { base, exercise, hot: heat, total, glasses: Math.max(1, Math.round(total / glass)) };
};

// Weight ----------------------------------------------------------------------

export interface WeightInput { current: number; goal: number; /** Change a week, in the same unit. */ pace: number }
export interface WeightPlan { same: boolean; gain: boolean; change: number; days: number; month: number }

export const weightPlan = ({ current, goal, pace }: WeightInput): WeightPlan => {
  const change = Math.abs(current - goal);
  if (change < 0.05) return { same: true, gain: false, change: 0, days: 0, month: 0 };
  return { same: false, gain: goal > current, change, days: Math.ceil((change / pace) * 7), month: pace * (MONTH_DAYS / 7) };
};

/** Weekly pace choices: up to 1 kg (2 lb) a week, the most the NHS and the CDC suggest. */
export const WEIGHT_PACES = { pound: [0.5, 1, 1.5, 2], kilogram: [0.25, 0.5, 0.75, 1] } as const;
