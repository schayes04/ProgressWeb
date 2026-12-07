// Small formatting helpers shared by the build (resolution tokens) and the
// calculators' page script, so numbers read the same in both.

import type { Plural } from '../content/types';

/**
 * Spacing between numbers and CJK characters, as the copy writes it: Japanese
 * puts the unit right after the number (1,000キロメートル); Chinese puts a space
 * between them (1,000 公里, 12 月 31 日), which Intl leaves out in places.
 */
export const tidyFor = (lang: string) => (text: string): string => {
  if (lang === 'ja') return text.replace(/(\d)\s(?=[^\x00-\x7F])/gu, '$1');
  if (lang.startsWith('zh')) return text.replace(/(\d)(?=[一-鿿])/gu, '$1 ').replace(/([一-鿿])(?=\d)/gu, '$1 ');
  return text;
};

/** Picks a count's word by the language's plural rules and puts the formatted number in for {n}. */
export const pluralFor = (lang: string) => {
  const rules = new Intl.PluralRules(lang);
  return (forms: Plural, n: number, formatted: string): string => {
    const category = rules.select(n) as keyof Plural;
    return (forms[category] ?? forms.other).replace('{n}', formatted);
  };
};

/** Fills {name} placeholders. Unknown names are left as they are, so a missing value shows up in review. */
export const fillIn = (template: string, values: Record<string, string>): string =>
  template.replace(/\{(\w+)\}/g, (token, name: string) => values[name] ?? token);
