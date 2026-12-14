// Slovak interface strings. Formal "vy", as Apple writes Slovak. The app runs in
// English on Slovak devices, so its name stays Progress, as shown under its icon.
// The download label matches Apple's Slovak badge ("Stiahnuť na App Store").
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Prejsť na obsah',
  landmarks: { main: 'Hlavné menu', breadcrumb: 'Navigačná cesta' },
  nav: { features: 'Funkcie', resolutions: 'Predsavzatia', support: 'Centrum pomoci', pressKit: 'Tlačové materiály' },
  download: 'Stiahnuť na App Store',
  downloadShort: 'Stiahnuť',
  platforms: 'Pre iPhone, iPad a Mac',
  rating: { label: '{rating} v App Store', spoken: 'Hodnotenie {rating} z 5 v App Store' },
  language: 'Jazyk',
  footer: { freeTools: 'Bezplatné nástroje', helpSocial: 'Pomoc a sociálne siete', policies: 'Súkromie a podmienky', madeBy: 'Od Shayes Apps' },
  notFound: { title: 'Stránka sa nenašla', body: 'Stránka, ktorú hľadáte, bola presunutá alebo nikdy neexistovala.', home: 'Prejsť na úvodnú stránku' },
  breadcrumbHome: 'Úvod',
  opening: 'Otvára sa Progress…',
};

export default ui;
