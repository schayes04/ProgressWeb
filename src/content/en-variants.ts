// en-GB, en-AU and en-CA, derived from the en-US copy. Spelling follows each
// market (colour, Help Centre, practise), distances and weights follow the app's
// own units (miles in the UK, kilometres in Australia and Canada, kilograms
// outside the US), and the home page title uses each store's subtitle.
import type { SiteContent } from './types';
import { derive } from './derive';
import enUS from './en-US';

type Swap = [string | RegExp, string];

/** Spelling shared by the UK, Australia and Canada. */
const commonwealth: Swap[] = [
  ['Help Center', 'Help Centre'],
  ['colors', 'colours'],
  ['Practice guitar', 'Practise guitar'],
  ['hours practiced', 'hours practised'],
  ['Lose 15 pounds at a steady pace', 'Lose 7 kg at a steady pace'],
  // New Year's resolution pages
  ['Practice an instrument', 'Practise an instrument'],
  ['Progress does this math for you', 'Progress does the maths for you'],
  ['count toward a', 'count towards a'],
];

/** Kilometres instead of miles, as the app shows them in Australia and Canada. */
const metric: Swap[] = [
  ['Miles Run', 'Kilometres Run'],
  ['Run 500 miles', 'Run 800 kilometres'],
  ['miles run', 'kilometres run'],
  ['to miles and workouts', 'to kilometres and workouts'],
];

const homeTitle = (subtitle: string) => (copy: SiteContent) => {
  copy.home.meta.title = `Progress: Goal Tracker – ${subtitle}`;
};

export const enGB: SiteContent = derive(enUS, [
  ...commonwealth,
  ['+$100', '+£100'],
], homeTitle('Savings, Debt & Tally Counter'));

export const enAU: SiteContent = derive(enUS, [
  ...commonwealth,
  ...metric,
], homeTitle('Savings, Books & Tally Counter'));

export const enCA: SiteContent = derive(enUS, [
  ...commonwealth,
  ...metric,
], homeTitle('Savings, Debt & Tally Counter'));
