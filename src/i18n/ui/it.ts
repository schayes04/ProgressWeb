// Interface strings, Italian. Voice ("tu") as in Apple's Italian marketing. The
// app's Italian name is Progresso ("l’app Progresso" in a sentence, as the app
// writes it); the download label matches Apple's Italian badge ("Scarica su
// App Store").
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progresso',
  skipToContent: 'Vai al contenuto',
  landmarks: { main: 'Menu principale', breadcrumb: 'Percorso di navigazione' },
  nav: { features: 'Funzionalità', resolutions: 'Buoni propositi', support: 'Centro assistenza', pressKit: 'Cartella stampa' },
  download: 'Scarica su App Store',
  downloadShort: 'Scarica',
  platforms: 'Per iPhone, iPad e Mac',
  rating: { label: '{rating} su App Store', spoken: 'Valutazione su App Store: {rating} su 5' },
  language: 'Lingua',
  footer: { freeTools: 'Strumenti gratuiti', helpSocial: 'Assistenza e social', policies: 'Privacy e condizioni', madeBy: 'Un’app di Shayes Apps' },
  notFound: { title: 'Pagina non trovata', body: 'La pagina che cercavi è stata spostata o non è mai esistita.', home: 'Torna alla pagina iniziale' },
  breadcrumbHome: 'Home',
  opening: 'Apertura dell’app Progresso…',
};

export default ui;
