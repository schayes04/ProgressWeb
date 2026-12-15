// Interface strings, Norwegian Bokmål. Voice ("du") as in Apple's Norwegian
// marketing. The app's name is its Norwegian one, Fremgang
// (CFBundleDisplayName), and «appen Fremgang» in running text. The badge text
// and Apple's system words follow Apple's Norwegian wording.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Fremgang',
  skipToContent: 'Hopp til innholdet',
  landmarks: { main: 'Hovedmeny', breadcrumb: 'Brødsmulesti' },
  nav: { features: 'Funksjoner', resolutions: 'Nyttårsforsetter', support: 'Hjelpesenter', pressKit: 'Pressemateriell' },
  download: 'Last ned fra App Store',
  downloadShort: 'Last ned',
  platforms: 'For iPhone, iPad og Mac',
  rating: { label: '{rating} i App Store', spoken: 'Vurdert til {rating} av 5 i App Store' },
  language: 'Språk',
  footer: { freeTools: 'Gratis verktøy', helpSocial: 'Hjelp og sosiale medier', policies: 'Personvern og vilkår', madeBy: 'Laget av Shayes Apps' },
  notFound: { title: 'Fant ikke siden', body: 'Siden du lette etter, er flyttet eller har aldri eksistert.', home: 'Gå til forsiden' },
  breadcrumbHome: 'Hjem',
  opening: 'Åpner appen Fremgang…',
};

export default ui;
