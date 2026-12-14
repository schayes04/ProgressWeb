// The free calculators' page script. The page renders the form with the
// locale's defaults and a JSON block (#calc-config) with the strings and
// formats; this fills in the dates, works out the plan on every change, and
// fills in the results and the app's Add Tracker card.

import {
  addDays, daysBetween, durationOf, isoDate, parseDate, today, yearlyDates,
  payoff, readingPlan, runningPlan, savingsPlan, waterPlan, weightPlan,
  KG_PER_POUND, KM_PER_MILE, ML_PER_OUNCE, WEIGHT_PACES, type Debt, type Duration, type Payoff,
} from '../lib/calculators';
import { fillIn, pluralFor, tidyFor } from '../lib/format';
import type { AppTerms, CalculatorKey, CalculatorsContent, Plural } from '../content/types';

type Distance = 'mile' | 'kilometer';
type Weight = 'pound' | 'kilogram';

export interface CalculatorConfig {
  key: CalculatorKey;
  lang: string;
  currency: string;
  /** The currency's display name, for the Unit row. */
  currencyName: string;
  labels: CalculatorsContent['labels'];
  /** The calculator's `fields` and `out` strings (and the running tracker names). */
  copy: Record<string, any>;
  app: AppTerms;
  /** The app's name for a weight tracker. */
  weightTracker: string;
}

const root = document.querySelector<HTMLElement>('[data-calculator]');
const configEl = document.getElementById('calc-config');
if (root && configEl) start(root, JSON.parse(configEl.textContent ?? '{}') as CalculatorConfig);

function start(root: HTMLElement, config: CalculatorConfig) {
  const { lang, labels, copy, app } = config;
  const out = copy.out as Record<string, string>;
  const fields = copy.fields as Record<string, any>;
  const tidy = tidyFor(lang);
  const plural = pluralFor(lang);
  const form = root.querySelector<HTMLFormElement>('form')!;

  // Formatting ---------------------------------------------------------------
  const nf = (max = 0, min = 0) => new Intl.NumberFormat(lang, { maximumFractionDigits: max, minimumFractionDigits: min });
  const number = (n: number, digits = 0) => nf(digits).format(n);
  /** Money, rounded up to a whole unit so a plan never falls short. */
  const money = (n: number, round: 'up' | 'near' = 'up') => new Intl.NumberFormat(lang, { style: 'currency', currency: config.currency, maximumFractionDigits: 0 })
    .format(round === 'up' ? Math.ceil(n - 1e-9) : Math.round(n));
  const unit = (n: number, u: string, digits = 1, display: 'short' | 'long' = 'short') =>
    tidy(new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay: display, maximumFractionDigits: digits }).format(n));
  const count = (forms: Plural, n: number, digits = 0) => tidy(plural(forms, Number(n.toFixed(digits)), number(n, digits)));
  const longDate = (d: Date) => tidy(new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(d));
  const shortDate = (d: Date) => tidy(new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(d));
  const monthYear = (d: Date) => tidy(new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d));
  const list = (items: string[]) => new Intl.ListFormat(lang, { style: 'short', type: 'unit' }).format(items);
  const duration = (d: Duration): string => {
    if ('days' in d) return unit(d.days, 'day', 0, 'long');
    if ('weeks' in d) return unit(d.weeks, 'week', 0, 'long');
    const parts: string[] = [];
    if (d.years) parts.push(unit(d.years, 'year', 0, 'long'));
    if (d.months || !d.years) parts.push(unit(d.months, 'month', 0, 'long'));
    return list(parts);
  };
  const fill = (template: string, values: Record<string, string>) => fillIn(template, values);

  // Form values --------------------------------------------------------------
  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
  const num = (name: string): number => {
    const value = Number(input(name)?.value.replace(',', '.') ?? '');
    return Number.isFinite(value) ? value : NaN;
  };
  const date = (name: string) => parseDate(input(name)?.value ?? '');

  // Default dates: the yearly goals run to December 31; weight and debt start today.
  const yearly = yearlyDates();
  const setDate = (name: string, d: Date) => { const el = input(name); if (el && !el.value) el.value = isoDate(d); };
  setDate('start', config.key === 'weight' ? today() : yearly.start);
  setDate('due', yearly.due);

  // Output -------------------------------------------------------------------
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const result = $('[data-result]');
  const error = $('[data-error]');
  const setup = $('[data-setup-rows]');
  const track = $('[data-track]');

  type Row = { label: string; value: string };
  const showError = (message: string) => {
    error.textContent = message;
    error.hidden = false;
    result.hidden = true;
    track.hidden = true;
  };
  const show = ({ label, big, sentence, rows = [], note }: { label?: string; big?: string; sentence: string; rows?: Row[]; note?: string }) => {
    error.hidden = true;
    result.hidden = false;
    const labelEl = result.querySelector<HTMLElement>('[data-label]');
    const bigEl = result.querySelector<HTMLElement>('[data-big]');
    if (labelEl) { labelEl.textContent = label ?? ''; labelEl.hidden = !label; }
    if (bigEl) { bigEl.textContent = big ?? ''; bigEl.hidden = !big; }
    $('[data-sentence]').textContent = sentence;
    const dl = result.querySelector<HTMLElement>('[data-rows]');
    if (dl) {
      dl.replaceChildren(...rows.map((r) => {
        const div = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = r.label;
        dd.textContent = r.value;
        div.append(dt, dd);
        return div;
      }));
      dl.hidden = !rows.length;
    }
    const noteEl = $('[data-note]');
    noteEl.textContent = note ?? '';
    noteEl.hidden = !note;
  };
  /** Fills the Add Tracker card, in the app's own words. */
  const card = (groups: Row[][]) => {
    track.hidden = false;
    setup.replaceChildren(...groups.map((rows) => {
      const dl = document.createElement('dl');
      dl.className = 'setup-group';
      for (const r of rows) {
        const div = document.createElement('div');
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dd.dir = 'auto';
        dt.textContent = r.label;
        dd.textContent = r.value;
        div.append(dt, dd);
        dl.append(div);
      }
      return dl;
    }));
  };
  // On right-to-left pages the card stays left to right, so each amount is isolated to keep its own order.
  const isolate = (v: string) => (document.documentElement.dir === 'rtl' ? `\u2068${v}\u2069` : v);
  const addAmount = (value: string) => app.addAmount.replace('{amount}', isolate(value));
  /** Start and goal dates, or an error. */
  const span = (): { start: Date; due: Date; days: number } | undefined => {
    const s = date('start');
    const d = date('due');
    if (!s || !d) return undefined;
    if (d <= s) { showError(labels.dateOrder); return undefined; }
    return { start: s, due: d, days: daysBetween(s, d) };
  };
  const positive = (...names: string[]) => {
    if (names.every((n) => num(n) > 0)) return true;
    showError(labels.number);
    return false;
  };

  // Units: switching converts what's entered, so the numbers keep their meaning.
  const unitSelect = input('unit') as HTMLSelectElement | null;
  let currentUnit = unitSelect?.value ?? '';
  const converted = root.querySelectorAll<HTMLInputElement>('[data-convert]');
  const affixes = root.querySelectorAll<HTMLElement>('[data-unit-affix]');
  const shortUnit = (u: string) => (app.units as Record<string, string>)[u] ?? u;
  const syncAffixes = () => affixes.forEach((a) => { a.textContent = shortUnit(currentUnit); });
  unitSelect?.addEventListener('change', () => {
    const next = unitSelect.value;
    const factor = next === 'kilometer' ? KM_PER_MILE : next === 'mile' ? 1 / KM_PER_MILE : next === 'kilogram' ? KG_PER_POUND : 1 / KG_PER_POUND;
    converted.forEach((el) => {
      if (el.value === '') return;
      const value = Number(el.value) * factor;
      el.value = String(Math.round(value * 10) / 10);
    });
    currentUnit = next;
    syncAffixes();
    if (config.key === 'weight') paceOptions();
    if (config.key === 'water') glassOptions();
  });

  // Weight: pace choices in the chosen unit.
  const paceOptions = () => {
    const select = input('pace') as HTMLSelectElement | null;
    if (!select) return;
    const paces = WEIGHT_PACES[currentUnit as Weight];
    const keep = select.selectedIndex >= 0 ? select.selectedIndex : 1;
    select.replaceChildren(...paces.map((p, i) => {
      const option = new Option(fill(fields.perWeek, { amount: unit(p, currentUnit, 2) }), String(p));
      option.selected = i === keep;
      return option;
    }));
  };
  // Water: glass sizes in fluid ounces with pounds, millilitres with kilograms.
  const GLASSES = { pound: [8, 12, 16, 20], kilogram: [200, 250, 330, 500] };
  const glassOptions = () => {
    const select = input('glass') as HTMLSelectElement | null;
    if (!select) return;
    const keep = select.selectedIndex >= 0 ? select.selectedIndex : 0;
    const imperial = currentUnit === 'pound';
    select.replaceChildren(...GLASSES[currentUnit as Weight].map((size, i) => {
      const ml = imperial ? size * ML_PER_OUNCE : size;
      const option = new Option(unit(size, imperial ? 'fluid-ounce' : 'milliliter', 0), String(ml));
      option.selected = i === keep;
      return option;
    }));
  };
  const volume = (ml: number) => (currentUnit === 'pound' ? unit(ml / ML_PER_OUNCE, 'fluid-ounce', 0) : unit(ml / 1000, 'liter', 1));

  // The calculators ------------------------------------------------------------

  const savings = () => {
    const s = span();
    if (!s) return;
    if (!positive('goal')) return;
    const goal = num('goal');
    const saved = Math.max(0, num('saved') || 0);
    const rate = Math.max(0, num('rate') || 0);
    const plan = savingsPlan({ goal, saved, days: s.days, rate });
    if (plan.done) { show({ sentence: fill(out.done, { goal: money(goal, 'near') }) }); track.hidden = true; return; }
    const rows: Row[] = [
      { label: labels.per.week, value: money(plan.week) },
      { label: labels.per.day, value: money(plan.day) },
      { label: labels.timeLeft, value: duration(durationOf(s.days)) },
    ];
    if (rate > 0) rows.push({ label: out.interest, value: money(plan.interest, 'near') });
    show({
      label: out.label,
      big: money(plan.month),
      sentence: fill(out.sentence, { month: money(plan.month), start: longDate(s.start), goal: money(goal, 'near'), due: longDate(s.due) }),
      rows,
    });
    card([
      [{ label: app.name, value: app.trackers.savings }, { label: app.unit, value: config.currencyName }],
      [{ label: app.initialValue, value: money(saved, 'near') }, { label: app.targetValue, value: money(goal, 'near') }],
      [{ label: app.start, value: shortDate(s.start) }, { label: app.dueDate, value: shortDate(s.due) }],
      [{ label: app.quickActions, value: addAmount(money(plan.week)) }],
    ]);
  };

  // Debt: rows of name, balance, rate and minimum payment.
  const debtRows = root.querySelector<HTMLElement>('[data-debts]');
  const debtTemplate = root.querySelector<HTMLTemplateElement>('[data-debt-template]');
  const addButton = root.querySelector<HTMLButtonElement>('[data-add-debt]');
  const MAX_DEBTS = 10;
  const relabel = () => {
    const rows = [...(debtRows?.querySelectorAll<HTMLElement>('[data-debt]') ?? [])];
    rows.forEach((row, i) => {
      const name = row.querySelector<HTMLInputElement>('[data-field="name"]')!;
      const remove = row.querySelector<HTMLButtonElement>('[data-remove]')!;
      remove.setAttribute('aria-label', fill(fields.remove ?? '', { name: name.value || fill(fields.newName ?? '', { n: String(i + 1) }) }));
      remove.hidden = rows.length === 1;
      row.querySelectorAll<HTMLInputElement>('input').forEach((el) => {
        const field = el.dataset.field;
        el.id = `debt-${i}-${field}`;
        row.querySelector<HTMLLabelElement>(`label[data-for="${field}"]`)?.setAttribute('for', el.id);
      });
    });
    if (addButton) addButton.hidden = rows.length >= MAX_DEBTS;
  };
  addButton?.addEventListener('click', () => {
    if (!debtRows || !debtTemplate) return;
    const n = debtRows.querySelectorAll('[data-debt]').length + 1;
    const row = debtTemplate.content.firstElementChild!.cloneNode(true) as HTMLElement;
    row.querySelector<HTMLInputElement>('[data-field="name"]')!.value = fill(fields.newName, { n: String(n) });
    debtRows.append(row);
    relabel();
    row.querySelector<HTMLInputElement>('[data-field="balance"]')?.focus();
    update();
  });
  debtRows?.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-remove]');
    if (!button) return;
    const row = button.closest('[data-debt]')!;
    const next = row.nextElementSibling ?? row.previousElementSibling;
    row.remove();
    relabel();
    next?.querySelector<HTMLInputElement>('input')?.focus();
    update();
  });

  const debt = () => {
    const rows = [...(debtRows?.querySelectorAll<HTMLElement>('[data-debt]') ?? [])];
    const value = (row: HTMLElement, field: string) => row.querySelector<HTMLInputElement>(`[data-field="${field}"]`)?.value ?? '';
    const debts: Debt[] = [];
    for (const [i, row] of rows.entries()) {
      const balance = Number(value(row, 'balance'));
      if (!balance) continue;
      const rate = Number(value(row, 'rate'));
      const minimum = Number(value(row, 'minimum'));
      if (!(balance > 0) || !(rate >= 0) || !(minimum >= 0) || value(row, 'rate') === '' || value(row, 'minimum') === '') { showError(out.incomplete); return; }
      debts.push({ name: value(row, 'name').trim() || fill(fields.newName, { n: String(i + 1) }), balance, rate, minimum });
    }
    if (!debts.length) { showError(labels.number); return; }
    const extra = Math.max(0, num('extra') || 0);
    const budget = debts.reduce((sum, d) => sum + d.minimum, 0) + extra;
    const snow = payoff(debts, extra, 'snowball');
    const aval = payoff(debts, extra, 'avalanche');
    if (!snow.ok || !aval.ok) {
      const reason = !snow.ok ? snow.reason : (aval as { reason: string }).reason;
      showError(reason === 'never' ? out.never : out.tooLong);
      return;
    }
    const start = today();
    const monthAfter = (months: number) => { const d = new Date(start); d.setUTCMonth(d.getUTCMonth() + months); return d; };
    const months = (n: number) => duration(n < 12 ? { years: 0, months: n } : { years: Math.floor(n / 12), months: n % 12 });
    const fillColumn = (method: 'snowball' | 'avalanche', p: Payoff) => {
      const col = $(`[data-method="${method}"]`);
      const set = (k: string, v: string) => { col.querySelector<HTMLElement>(`[data-v="${k}"]`)!.textContent = v; };
      set('debtFree', monthYear(monthAfter(p.months)));
      set('time', months(p.months));
      set('interest', money(p.interest, 'near'));
      set('first', `${p.order[0].name} · ${monthYear(monthAfter(p.order[0].month))}`);
      const ol = col.querySelector<HTMLOListElement>('[data-v="order"]')!;
      ol.replaceChildren(...p.order.map((d) => { const li = document.createElement('li'); li.textContent = d.name; return li; }));
    };
    fillColumn('snowball', snow);
    fillColumn('avalanche', aval);
    const saved = Math.round(snow.interest - aval.interest);
    const sameOrder = snow.order.every((d, i) => d.name === aval.order[i].name);
    const sooner = aval.order[0].month - snow.order[0].month;
    const verdict: string[] = [];
    if (sameOrder) verdict.push(out.same);
    else {
      if (saved >= 1) verdict.push(fill(out.saves, { amount: money(saved, 'near') }));
      if (sooner > 0) verdict.push(fill(out.sooner, { time: months(sooner) }));
    }
    show({ sentence: fill(out.budget, { amount: money(budget, 'near') }), note: verdict.join(' ') });
    const best = aval.months <= snow.months ? aval : snow;
    const total = debts.reduce((sum, d) => sum + d.balance, 0);
    card([
      [{ label: app.name, value: app.trackers.debt }, { label: app.unit, value: config.currencyName }],
      [{ label: app.initialValue, value: money(0, 'near') }, { label: app.targetValue, value: money(total, 'near') }],
      [{ label: app.start, value: shortDate(start) }, { label: app.dueDate, value: shortDate(monthAfter(best.months)) }],
      [{ label: app.quickActions, value: addAmount(money(budget, 'near')) }],
    ]);
  };

  const reading = () => {
    const s = span();
    if (!s) return;
    if (!positive('books', 'pages')) return;
    const books = num('books');
    const read = Math.max(0, num('read') || 0);
    const plan = readingPlan({ books, pages: num('pages'), read, days: s.days, speed: Math.max(0, num('speed') || 0) });
    const counts = labels.counts;
    if (plan.done) { show({ sentence: fill(out.done, { books: count(counts.books, books) }) }); track.hidden = true; return; }
    const rows: Row[] = [];
    if (plan.minutesPerDay) rows.push({ label: out.minutes, value: unit(plan.minutesPerDay, 'minute', 0, 'long') });
    rows.push(
      { label: labels.per.week, value: count(counts.pages, plan.pagesPerWeek) },
      { label: out.month, value: count(counts.books, plan.booksPerMonth, 1) },
      { label: out.everyBook, value: unit(Math.max(1, Math.round(plan.daysPerBook)), 'day', 0, 'long') },
    );
    show({
      label: out.label,
      big: count(counts.pages, plan.pagesPerDay),
      sentence: fill(out.sentence, { pages: count(counts.pages, plan.pagesPerDay), books: count(counts.books, books - read), due: longDate(s.due) }),
      rows,
    });
    card([
      [{ label: app.name, value: app.trackers.books }, { label: app.unit, value: app.units.books }],
      [{ label: app.initialValue, value: number(read) }, { label: app.targetValue, value: number(books) }],
      [{ label: app.start, value: shortDate(s.start) }, { label: app.dueDate, value: shortDate(s.due) }],
      [{ label: app.quickActions, value: addAmount(number(1)) }],
    ]);
  };

  const running = () => {
    const s = span();
    if (!s) return;
    if (!positive('goal')) return;
    const u = currentUnit as Distance;
    const goal = num('goal');
    const done = Math.max(0, num('done') || 0);
    const now = Math.max(0, num('now') || 0);
    const plan = runningPlan({ goal, done, days: s.days, runs: Math.max(1, num('runs') || 1), now });
    const d = (n: number) => unit(n, u, 1);
    if (plan.done) { show({ sentence: fill(out.done, { goal: d(goal) }) }); track.hidden = true; return; }
    let note: string | undefined;
    if (plan.ramp?.kind === 'build') note = fill(out.ramp, { now: d(now), target: d(plan.ramp.target), date: longDate(addDays(s.start, plan.ramp.weeks * 7 - 1)) });
    else if (plan.ramp?.kind === 'short') note = fill(out.rampTooShort, { now: d(now), due: longDate(s.due) });
    else if (plan.ramp?.kind === 'already') note = fill(out.already, { now: d(now) });
    show({
      label: out.label,
      big: d(plan.week),
      sentence: fill(out.sentence, { week: d(plan.week), goal: d(goal), due: longDate(s.due) }),
      rows: [
        { label: out.perRun, value: d(plan.perRun) },
        { label: labels.per.month, value: d(plan.month) },
        { label: labels.per.day, value: d(plan.day) },
      ],
      note,
    });
    card([
      [{ label: app.name, value: copy.tracker[u] }, { label: app.unit, value: app.units[u] }],
      [{ label: app.initialValue, value: d(done) }, { label: app.targetValue, value: d(goal) }],
      [{ label: app.start, value: shortDate(s.start) }, { label: app.dueDate, value: shortDate(s.due) }],
      [{ label: app.quickActions, value: addAmount(d(Math.round(plan.perRun * 2) / 2)) }],
    ]);
  };

  const water = () => {
    if (!positive('weight')) return;
    const weight = num('weight');
    const kg = currentUnit === 'pound' ? weight * KG_PER_POUND : weight;
    const glass = num('glass');
    const plan = waterPlan({ kg, minutes: Math.max(0, num('minutes') || 0), hot: (input('hot') as HTMLInputElement).checked, glass });
    const size = (input('glass') as HTMLSelectElement).selectedOptions[0]?.text ?? '';
    const glasses = count(labels.counts.glasses, plan.glasses);
    const rows: Row[] = [{ label: out.base, value: volume(plan.base) }];
    if (plan.exercise) rows.push({ label: out.exercise, value: `+${volume(plan.exercise)}` });
    if (plan.hot) rows.push({ label: out.hot, value: `+${volume(plan.hot)}` });
    rows.push({ label: out.glasses, value: glasses });
    show({ label: out.label, big: volume(plan.total), sentence: fill(out.sentence, { total: volume(plan.total), glasses, size }), rows, note: out.note });
    card([
      [{ label: app.name, value: app.trackers.water }, { label: app.unit, value: app.units.glasses }],
      [{ label: app.initialValue, value: number(0) }, { label: app.targetValue, value: number(plan.glasses) }],
      [{ label: app.resets, value: app.daily }],
      [{ label: app.quickActions, value: [1, 2].map((n) => addAmount(number(n))).join(' · ') }],
    ]);
  };

  const weight = () => {
    const s = date('start');
    if (!s) return;
    if (!positive('current', 'goal')) return;
    const current = num('current');
    const goal = num('goal');
    const pace = num('pace');
    const u = currentUnit as Weight;
    const w = (n: number) => unit(n, u, 1);
    const plan = weightPlan({ current, goal, pace });
    if (plan.same) { show({ sentence: out.same }); track.hidden = true; return; }
    const reach = addDays(s, plan.days);
    show({
      label: out.label,
      big: longDate(reach),
      sentence: fill(out.sentence, { pace: w(pace), goal: w(goal), date: longDate(reach) }),
      rows: [
        { label: plan.gain ? out.gain : out.lose, value: w(plan.change) },
        { label: labels.timeLeft, value: duration(durationOf(plan.days)) },
        { label: labels.per.month, value: w(plan.month) },
      ],
      note: out.note,
    });
    card([
      [{ label: app.name, value: config.weightTracker }, { label: app.unit, value: app.units[u] }],
      [{ label: app.initialValue, value: w(current) }, { label: app.targetValue, value: w(goal) }],
      [{ label: app.start, value: shortDate(s) }, { label: app.dueDate, value: shortDate(reach) }],
    ]);
  };

  const run = { savings, debt, reading, running, water, weight }[config.key];
  const update = () => run();

  if (config.key === 'weight') paceOptions();
  if (config.key === 'water') glassOptions();
  syncAffixes();
  relabel();
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (event) => { event.preventDefault(); update(); });
  root.dataset.ready = '';
  update();
}
