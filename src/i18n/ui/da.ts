// Interface strings, Danish. Voice "du", as on Apple's Danish pages. The app's
// name is Fremskridt, as the app itself is in Danish ("appen Fremskridt" in
// running text); the download badge follows Apple's Danish badge ("Hent i App
// Store").
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Fremskridt',
  skipToContent: 'Gå til indhold',
  landmarks: { main: 'Hovedmenu', breadcrumb: 'Brødkrummesti' },
  nav: { features: 'Funktioner', resolutions: 'Nytårsforsætter', support: 'Hjælpecenter', pressKit: 'Pressekit' },
  download: 'Hent i App Store',
  downloadShort: 'Hent',
  platforms: 'Til iPhone, iPad og Mac',
  rating: { label: '{rating} i App Store', spoken: 'Bedømt til {rating} ud af 5 stjerner i App Store' },
  language: 'Sprog',
  footer: { freeTools: 'Gratis værktøjer', helpSocial: 'Hjælp og sociale medier', policies: 'Privatliv og vilkår', madeBy: 'Lavet af Shayes Apps' },
  notFound: { title: 'Siden blev ikke fundet', body: 'Den side, du leder efter, er flyttet eller har aldrig eksisteret.', home: 'Gå til forsiden' },
  breadcrumbHome: 'Forside',
  opening: 'Åbner appen Fremskridt…',
};

export default ui;
