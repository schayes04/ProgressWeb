// Interface strings in Finnish. Voice: informal "sinä", as in Apple's Finnish
// marketing. The app's Finnish name is Edistys (”Edistys-appi” in running text),
// as under its icon. The download label matches Apple's Finnish badge.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Edistys',
  skipToContent: 'Siirry sisältöön',
  landmarks: { main: 'Päävalikko', breadcrumb: 'Murupolku' },
  nav: { features: 'Ominaisuudet', resolutions: 'Uudenvuodenlupaukset', support: 'Ohjekeskus', pressKit: 'Lehdistöpaketti' },
  download: 'Lataa App Storesta',
  downloadShort: 'Lataa',
  platforms: 'iPhonelle, iPadille ja Macille',
  rating: { label: '{rating} App Storessa', spoken: 'Arvio {rating} viidestä App Storessa' },
  language: 'Kieli',
  footer: { freeTools: 'Ilmaiset työkalut', helpSocial: 'Ohjeet ja some', policies: 'Tietosuoja ja ehdot', madeBy: 'Tekijä: Shayes Apps' },
  notFound: { title: 'Sivua ei löytynyt', body: 'Etsimäsi sivu on siirretty, tai sitä ei ole koskaan ollut.', home: 'Siirry etusivulle' },
  breadcrumbHome: 'Etusivu',
  opening: 'Edistys-appi avautuu…',
};

export default ui;
