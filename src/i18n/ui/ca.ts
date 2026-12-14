// Interface strings, Catalan. Voice ("tu") as in Apple's Catalan software. The
// app isn't translated into Catalan, so its name stays Progress; the download
// label matches Apple's Catalan badge ("Descarregar a l’App Store").
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Salta al contingut',
  landmarks: { main: 'Menú principal', breadcrumb: 'Ruta de navegació' },
  nav: { features: 'Funcions', resolutions: 'Propòsits', support: 'Centre d’ajuda', pressKit: 'Dossier de premsa' },
  download: 'Descarregar a l’App Store',
  downloadShort: 'Descarrega',
  platforms: 'Per a iPhone, iPad i Mac',
  rating: { label: '{rating} a l’App Store', spoken: 'Valoració de {rating} sobre 5 a l’App Store' },
  language: 'Idioma',
  footer: { freeTools: 'Eines gratuïtes', helpSocial: 'Ajuda i xarxes socials', policies: 'Privacitat i condicions', madeBy: 'Una app de Shayes Apps' },
  notFound: { title: 'No s’ha trobat la pàgina', body: 'La pàgina que buscaves s’ha mogut o no ha existit mai.', home: 'Torna a la pàgina d’inici' },
  breadcrumbHome: 'Inici',
  opening: 'S’està obrint Progress…',
};

export default ui;
