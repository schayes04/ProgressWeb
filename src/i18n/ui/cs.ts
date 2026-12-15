// Czech interface strings. Formal "vy", as Apple writes Czech. The app's Czech
// name is Pokrok, as shown under its icon; „aplikace Pokrok“ in running text.
// The download label matches Apple's Czech badge ("Stáhnout v App Store").
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Pokrok',
  skipToContent: 'Přejít na obsah',
  landmarks: { main: 'Hlavní menu', breadcrumb: 'Drobečková navigace' },
  nav: { features: 'Funkce', resolutions: 'Předsevzetí', support: 'Centrum nápovědy', pressKit: 'Tiskové materiály' },
  download: 'Stáhnout v App Store',
  downloadShort: 'Stáhnout',
  platforms: 'Pro iPhone, iPad a Mac',
  rating: { label: '{rating} v App Storu', spoken: 'Hodnocení {rating} z 5 v App Storu' },
  language: 'Jazyk',
  footer: { freeTools: 'Nástroje zdarma', helpSocial: 'Nápověda a sociální sítě', policies: 'Soukromí a podmínky', madeBy: 'Od Shayes Apps' },
  notFound: { title: 'Stránka nenalezena', body: 'Stránka, kterou hledáte, byla přesunuta nebo nikdy neexistovala.', home: 'Přejít na úvodní stránku' },
  breadcrumbHome: 'Úvod',
  opening: 'Otevírá se aplikace Pokrok…',
};

export default ui;
