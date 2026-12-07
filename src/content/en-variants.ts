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
  // Free calculators
  [/\btoward\b/g, 'towards'],
  ['Kilometers Run', 'Kilometres Run'],
  ['half an ounce of water for every pound you weigh, which is about 33 ml per kilogram', 'about 33 ml of water for every kilogram you weigh, or half an ounce per pound'],
  ['A common estimate is half an ounce per pound of body weight', 'A common estimate is 33 ml per kilogram of body weight'],
];

/** Kilometres instead of miles, as the app shows them in Australia and Canada. */
const metric: Swap[] = [
  ['Miles Run', 'Kilometres Run'],
  ['Run 500 miles', 'Run 800 kilometres'],
  ['miles run', 'kilometres run'],
  ['to miles and workouts', 'to kilometres and workouts'],
];

/** The home page title uses each store's subtitle. The running calculator keeps both tracker names, whatever the default unit. */
const patch = (subtitle: string) => (copy: SiteContent) => {
  copy.home.meta.title = `Progress: Goal Tracker – ${subtitle}`;
  copy.calculators.running.tracker = { mile: 'Miles Run', kilometer: 'Kilometres Run' };
};

export const enGB: SiteContent = derive(enUS, [
  ...commonwealth,
  ['+$100', '+£100'],
  ['The yearly rate (APY) on your savings account.', 'The yearly rate (AER) on your savings account.'],
], patch('Savings, Debt & Tally Counter'));

export const enAU: SiteContent = derive(enUS, [
  ...commonwealth,
  ...metric,
  ['The yearly rate (APY) on your savings account.', 'The yearly rate (p.a.) on your savings account.'],
], patch('Savings, Books & Tally Counter'));

export const enCA: SiteContent = derive(enUS, [
  ...commonwealth,
  ...metric,
  ['The yearly rate (APY) on your savings account.', 'The yearly interest rate on your savings account.'],
], patch('Savings, Debt & Tally Counter'));
