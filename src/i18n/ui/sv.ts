// Interface strings, Swedish. Voice ("du") as in Apple's Swedish marketing.
// The app's name is its Swedish one, Framsteg (CFBundleDisplayName), and
// "appen Framsteg" in running text. The badge text and Apple's system words
// follow Apple's Swedish wording.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Framsteg',
  skipToContent: 'Hoppa till innehållet',
  landmarks: { main: 'Huvudmeny', breadcrumb: 'Brödsmulor' },
  nav: { features: 'Funktioner', resolutions: 'Nyårslöften', support: 'Hjälpcenter', pressKit: 'Pressmaterial' },
  download: 'Hämta i App Store',
  downloadShort: 'Hämta',
  platforms: 'För iPhone, iPad och Mac',
  rating: { label: '{rating} i App Store', spoken: 'Betyg {rating} av 5 i App Store' },
  language: 'Språk',
  footer: { freeTools: 'Gratis verktyg', helpSocial: 'Hjälp och sociala medier', policies: 'Integritet och villkor', madeBy: 'Skapad av Shayes Apps' },
  notFound: { title: 'Sidan hittades inte', body: 'Sidan du letade efter har flyttats eller har aldrig funnits.', home: 'Gå till startsidan' },
  breadcrumbHome: 'Start',
  opening: 'Öppnar appen Framsteg…',
};

export default ui;
